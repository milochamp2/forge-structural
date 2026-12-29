import { z } from "zod";
export const schema = z.object({
  name: z.string().trim().min(1).max(200),
  company: z.string().trim().max(200).default(""),
  email: z.email().max(200),
  phone: z.string().trim().max(200).default(""),
  suburb: z.string().trim().min(1).max(200),
  service: z.enum([
    "Full steel package",
    "Detailing",
    "Fabrication",
    "Supply",
    "Installation",
  ]),
  details: z.string().trim().min(1).max(4000),
  consent: z.literal("yes"),
  fileIds: z.array(z.uuid()).max(5).default([]),
});
export type InputType = z.infer<typeof schema>;
export type OutputType = { reference: string };
