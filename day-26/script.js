const welcomeForm = document.querySelector("#welcome-form");
const nicknameInput = document.querySelector("#nickname-input");
const welcomeMessage = document.querySelector("#welcome-message");

function getWelcomeMessage(nickname) {
  return "Welcome to the Learning Hub, " + nickname;
}

function handleWelcomeSubmit(event) {
  event.preventDefault();

  const nickName = nicknameInput.value.trim();

  if (nickName === "") {
    welcomeMessage.textContent = "Enter a fictional nickname.";
    return;
  }

  welcomeMessage.textContent = getWelcomeMessage(nickName);
}

welcomeForm.addEventListener("submit", handleWelcomeSubmit);
