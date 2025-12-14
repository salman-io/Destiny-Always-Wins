export function triggerFailure(level) {
  const msg =
    level.failureMessages[
      Math.floor(Math.random() * level.failureMessages.length)
    ];

  const messageBox = document.getElementById("message");
  const canvas = document.getElementById("game");

  messageBox.innerText = msg;
  messageBox.classList.add("show");
  canvas.classList.add("shake");

  setTimeout(() => {
    messageBox.classList.remove("show");
    canvas.classList.remove("shake");
  }, 800);
}
