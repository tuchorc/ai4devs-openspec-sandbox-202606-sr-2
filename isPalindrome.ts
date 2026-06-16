/**
 * Returns true if the given word is a palindrome, false otherwise.
 *
 * Leading/trailing spaces are ignored. Accented and special characters are
 * reduced to their base ASCII equivalent before comparison. Input containing
 * more than one word (i.e. internal whitespace) immediately returns false.
 *
 * @param word - The string to test.
 */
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
