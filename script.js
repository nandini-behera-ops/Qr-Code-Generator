let qrGenBtn = document.querySelector("#qr-gen-btn");
qrGenBtn.addEventListener("click", () => {
  let textInput = document.querySelector("#text-input");
  let text = textInput.value;
  textInput.value = "";

  let oldImg = document.querySelector("img");

  if (oldImg) {
    oldImg.remove();
  }

  let qrImg = document.createElement("img");
  qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`;
  qrImg.alt = "QR Code";
  textInput.insertAdjacentElement("afterend", qrImg);
});
