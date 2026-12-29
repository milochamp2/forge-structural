/** What builders may attach to an enquiry. Shared by the form and the upload endpoint. */
export const planFileRules = {
  maxFiles: 5,
  maxBytes: 50 * 1024 * 1024,
  types: {
    pdf: "application/pdf",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    heic: "image/heic",
    dwg: "application/octet-stream",
    dxf: "application/octet-stream",
  } as Record<string, string>,
  extension: (name: string) => name.split(".").pop()?.toLowerCase() ?? "",
  check(file: { name: string; size: number }): string | null {
    if (!Object.hasOwn(planFileRules.types, planFileRules.extension(file.name)))
      return `${file.name} can't be attached. Use PDF, DWG, DXF, JPG, PNG or HEIC.`;
    if (file.size <= 0) return `${file.name} is empty.`;
    if (file.size > planFileRules.maxBytes)
      return `${file.name} is over 50 MB.`;
    return null;
  },
};
