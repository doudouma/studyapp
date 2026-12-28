/**
 * Split a comma/whitespace-separated tag string into individual tags.
 * Matches the server's normalizeTags() splitting rules (comma, Chinese comma,
 * and any whitespace) so client-side input, display, and filtering agree.
 */
export function splitTags(raw: string | null | undefined): string[] {
  return String(raw ?? "")
    .split(/[,，\s]+/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}
