/**
 * Get the ordinal representation of a number.
 *
 * @param {number | string} n - The number to convert to ordinal
 * @returns {string} - The ordinal string
 *
 * @example
 * 1 => "1st"
 * 2 => "2nd"
 * 3 => "3rd"
 * 4 => "4th"
 */
export const getOrdinal = (n: number | string): string => {
  const num = Number(n);

  if (isNaN(num)) return String(n);

  const j = num % 10,
    k = num % 100;

  if (k >= 11 && k <= 13) return `${num}<sup>th</sup>`;

  switch (j) {
    case 1:
      return `${num}<sup>st</sup>`;
    case 2:
      return `${num}<sup>nd</sup>`;
    case 3:
      return `${num}<sup>rd</sup>`;
    default:
      return `${num}<sup>th</sup>`;
  }
};

/**
 * Format chapters array into condensed ranges.
 *
 * @param {Array<number | string>} chapters - Array of chapter numbers or strings
 * @returns {string} - Formatted chapter ranges
 *
 * @example
 * [1] => "1"
 * [1,2] => "1-2"
 * [1,2,3] => "1-3"
 * [1,3,4] => "1,3-4"
 */
export const formatChapters = (chapters: Array<number | string>): string => {
  // Try to coerce to numbers for range detection
  const nums = chapters.map((c) => Number(c)).filter((n) => !Number.isNaN(n)) as number[];

  if (nums.length === 0) {
    // fallback to original join if values are non-numeric
    return chapters.join(", ");
  }

  const sorted = Array.from(new Set(nums)).sort((a, b) => a - b);
  const parts: string[] = [];

  let start = sorted[0];
  let end = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const cur = sorted[i];
    if (cur === end + 1) {
      end = cur;
    } else {
      parts.push(start === end ? `${start}` : `${start}-${end}`);
      start = end = cur;
    }
  }

  parts.push(start === end ? `${start}` : `${start}-${end}`);
  return parts.join(", ");
};
