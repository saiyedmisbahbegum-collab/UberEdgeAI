const normalize = (str) =>
  String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

const skeleton = (str) =>
  normalize(str)
    .replace(/[aeiou]/g, '')
    .replace(/(.)\1+/g, '$1');

export const findMatchingOption = (typedText, list = [], labelKey = 'label') => {
  const cleaned = normalize(typedText);
  if (cleaned.length < 3) return null;

  // 1. Exact match (handles "surat", "surat ", "SURAT")
  const exact = list.find((item) => normalize(item[labelKey]) === cleaned);
  if (exact) return exact;

  // 2. Prefix match (handles "guj", "sur" when only 1 option matches)
  const prefixMatches = list.filter((item) =>
    normalize(item[labelKey]).startsWith(cleaned)
  );
  if (prefixMatches.length === 1) return prefixMatches[0];

  // 3. Typo-tolerant match (handles "gujrat", "gujrat ", "ahmdabad")
  const querySkeleton = skeleton(cleaned);
  if (querySkeleton.length >= 3) {
    const fuzzyMatches = list.filter(
      (item) => skeleton(item[labelKey]) === querySkeleton
    );
    if (fuzzyMatches.length === 1) return fuzzyMatches[0];
  }

  return null;
};
