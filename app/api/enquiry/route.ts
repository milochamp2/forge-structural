import { createClient } from "@supabase/supabase-js";
import { createHmac, randomUUID } from "node:crypto";
import { schema } from "../../schema";
import { planFileRules as rules } from "../../planFileRules";
import { z } from "zod";

const uploadSchema = z.object({
  upload: z.literal(true),
  name: z.string().min(1).max(255),
  size: z.number().int().positive(),
});
const fail = (error: string, status = 400) =>
  Response.json({ error }, { status });
export async function POST(request: Request) {
  const url = process.env.SUPABASE_URL,
    key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key)
    return fail(
      "Online enquiries are unavailable. Please call or email Jarrod.",
      503,
    );
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return fail("Expected JSON", 415);
  const raw = await request.text();
  if (raw.length > 22000) return fail("Request too large", 413);
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return fail("Invalid JSON");
  }
  const parsed = z.union([uploadSchema, schema]).safeParse(input);
  if (!parsed.success) return fail("Please check the required information.");
  const data = parsed.data;
  const upload = "upload" in data;
  const ip = request.headers.get("x-real-ip") || "local";
  const fingerprint = createHmac("sha256", key).update(ip).digest("hex");
  const db = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  try {
    const limit = await db.rpc("forge_limit", {
      actor: fingerprint,
      kind: upload ? "upload" : "submit",
    });
    if (limit.error) throw limit.error;
    if (!limit.data)
      return fail("Too many requests. Please try again in an hour.", 429);
    if ("upload" in data) {
      const issue = rules.check(data);
      if (issue) return fail(issue);
      const id = randomUUID(),
        path = id + "." + rules.extension(data.name);
      const ticket = await db.storage
        .from("forge-plans")
        .createSignedUploadUrl(path);
      if (ticket.error) throw ticket.error;
      const row = await db
        .from("forge_files")
        .insert({ id, path, original_name: data.name, bytes: data.size });
      if (row.error) throw row.error;
      return Response.json({ id, signedUrl: ticket.data.signedUrl });
    }
    const { fileIds, ...details } = data;
    const reference = "FS-" + randomUUID().slice(0, 13).toUpperCase();
    const saved = await db.rpc("forge_submit", {
      details,
      ids: fileIds,
      ref: reference,
    });
    if (saved.error) throw saved.error;
    if (!saved.data) return fail("Please remove and reattach the plans.");
    return Response.json({ reference });
  } catch {
    return fail(
      "Could not save your enquiry. Please call or email Jarrod.",
      503,
    );
  }
}
