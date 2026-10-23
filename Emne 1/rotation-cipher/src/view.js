function getInputText() {
  return document.getElementById("inputText").value;
}

function showResult(text) {
  document.getElementById("resultText").textContent = text;
}

function bindButtons(onEncrypt, onDecrypt) {
  document.getElementById("encryptButton").addEventListener("click", onEncrypt);
  document.getElementById("decryptButton").addEventListener("click", onDecrypt);
}
