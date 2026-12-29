export async function uploadPlan(file: File): Promise<string> {
  const response = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ upload: true, name: file.name, size: file.size }),
  });
  const ticket = await response.json();
  if (!response.ok) throw Error(ticket.error);
  const body = new FormData();
  body.append("cacheControl", "0");
  body.append("", file, file.name);
  const result = await fetch(ticket.signedUrl, { method: "PUT", body });
  if (!result.ok) throw Error("Upload failed");
  return ticket.id;
}
