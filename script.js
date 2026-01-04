const chatBody = document.getElementById("chatBody");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  messageInput.value = "";

  setTimeout(() => {
    respondToUser(text);
  }, 600);
}

function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.className = `message ${type}`;
  msg.textContent = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function respondToUser(text) {
  const msg = text.toLowerCase();
  let reply = "";

  if (msg === "hi" || msg === "hello" || msg === "hey") {
    reply = "Hi there! 👋 Hope you're having a great day!";
  }
  else if (msg.includes("how are you")) {
    reply = "I'm doing great 😊 Thanks for asking! How can I help you today?";
  }
  else {
    reply = "That's interesting! Tell me more 😊";
  }

  addMessage(reply, "bot");
}
