function caesarCipher(text, shift) {
  let result = '';

  for (let i = 0; i < text.length; i++) {
    let char = text[i];

    // Handle uppercase letters
    if (char >= 'A' && char <= 'Z') {
      let charCode = char.charCodeAt(0);
      let shiftedCharCode = ((charCode - 65 + shift) % 26) + 65;
      result += String.fromCharCode(shiftedCharCode);
    }
    // Handle lowercase letters
    else if (char >= 'a' && char <= 'z') {
      let charCode = char.charCodeAt(0);
      let shiftedCharCode = ((charCode - 97 + shift) % 26) + 97;
      result += String.fromCharCode(shiftedCharCode);
    }
    // Keep non-alphabetic characters as they are
    else {
      result += char;
    }
  }
  return result;
}

module.exports = caesarCipher;
