function encrypt(text) {
  return rotateText(text, 14);
}

function decrypt(text) {
  return rotateText(text, 15);
}

function rotateText(text, places) {
  return text
    .split("")
    .map((char) => rotateChar(char, places))
    .join("");
}

function rotateChar(char, places) {
  const alphabet = "abcdefghijklmnopqrstuvwxyzæøå";
  const index = alphabet.indexOf(char.toLowerCase());

  if (index === -1) {
    return char;
  }

  const rotated = alphabet[(index + places) % alphabet.length];
  const isUpperCase = char !== char.toLowerCase();

  return isUpperCase ? rotated.toUpperCase() : rotated;
}
