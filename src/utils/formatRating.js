/**
 * Format a movie or series rating into a consistent "/10" display string.
 */
export function formatRating(rating) {
  if (rating === undefined || rating === null || rating === "") return "";
  const text = String(rating).trim();
  if (!text) return "";
  return text.includes("/") ? text : `${text}/10`;
}
