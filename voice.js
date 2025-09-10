const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const userText = document.getElementById("userText");
const botReply = document.getElementById("botReply");

let recognition;
let isListening = false;

if ('webkitSpeechRecognition' in window) {
  recognition = new webkitSpeechRecognition();
  recognition.lang = 'en-US'; // Change to local language if needed
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    userText.textContent = "🎤 Listening...";
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    userText.textContent = transcript;
    fakeBotReply(transcript);
  };

  recognition.onend = () => {
    startBtn.disabled = false;
    stopBtn.disabled = true;
  };

} else {
  alert("Your browser does not support Speech Recognition. Try Chrome.");
}

startBtn.addEventListener("click", () => {
  recognition.start();
  startBtn.disabled = true;
  stopBtn.disabled = false;
});

stopBtn.addEventListener("click", () => {
  recognition.stop();
  startBtn.disabled = false;
  stopBtn.disabled = true;
});

// Simulated AI response
function fakeBotReply(userInput) {
  const responses = [
    "Maize should be harvested when the kernels are hard and yellow.",
    "Water tomatoes regularly to avoid blossom-end rot.",
    "For better yields, use organic compost in your soil.",
    "Avoid overwatering to prevent root rot.",
    "Pests can be reduced by planting marigolds nearby."
  ];

  const reply = responses[Math.floor(Math.random() * responses.length)];
  
  botReply.textContent = "";
  let i = 0;
  const typing = setInterval(() => {
    botReply.textContent += reply[i];
    i++;
    if (i >= reply.length) {
      clearInterval(typing);
      speak(reply);
    }
  }, 50);
}

