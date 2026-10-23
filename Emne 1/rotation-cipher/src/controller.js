function handleEncryptClick() {
  showResult(encrypt(getInputText()));
}

function handleDecryptClick() {
  showResult(decrypt(getInputText()));
}

bindButtons(handleEncryptClick, handleDecryptClick);
