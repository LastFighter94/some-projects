const PASSWORD_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

export function generatePassword(length = 16): string {
  const alphabet = PASSWORD_ALPHABET;
  const out: string[] = [];

  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const buf = new Uint32Array(length);
    crypto.getRandomValues(buf);
    for (let i = 0; i < length; i++) {
      out.push(alphabet[buf[i] % alphabet.length]);
    }
    return out.join("");
  }

  for (let i = 0; i < length; i++) {
    const idx = Math.floor(Math.random() * alphabet.length);
    out.push(alphabet[idx]);
  }
  return out.join("");
}
