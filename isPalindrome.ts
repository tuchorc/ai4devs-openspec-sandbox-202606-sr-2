export function isPalindrome(word: string): boolean {
  const trimmed = word.trim();

  if (/\s/.test(trimmed)) {
    return false;
  }

  const normalized = trimmed
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

  return normalized === normalized.split("").reverse().join("");
}
