/* FarmBot JS: typing effect + voice + presets (7) + 20-response DB */

const responses = {
  "how to grow maize": "Plant maize seeds 2-3cm deep in moist soil, with spacing of 25cm between plants.",
  "best fertilizer for maize": "NPK 15:15:15 is a good general fertilizer for maize during early growth.",
  "how to water tomatoes": "Tomatoes need deep watering 2-3 times a week depending on the weather.",
  "how to control tomato blight": "Remove infected leaves, avoid overhead watering, and use fungicides like Mancozeb.",
  "how to plant tomatoes": "Plant tomato seedlings 45cm apart in rows, with full sunlight exposure.",
  "maize diseases": "Common maize diseases include Maize Streak Virus and Leaf Blight.",
  "tomato diseases": "Common tomato diseases include blight, wilt, and leaf curl.",
  "how to store maize": "Dry maize grains to below 13% moisture and store in airtight containers or bags.",
  "how to harvest tomatoes": "Pick tomatoes when they are fully red but still firm for best quality.",
  "best soil for maize": "Loamy soil rich in organic matter is best for maize cultivation.",
  "best soil for tomatoes": "Well-drained sandy loam soil with pH between 6.0-6.8 is ideal for tomatoes.",
  "pests in tomatoes": "Watch out for aphids, whiteflies, and fruit borers.",
  "pests in maize": "Maize stalk borer and armyworms are common pests.",
  "how to irrigate maize": "Maize requires 500-800mm of water throughout its growth period.",
  "how to irrigate tomatoes": "Use drip irrigation to keep soil moist but not waterlogged.",
  "organic fertilizer for maize": "Compost and manure are good organic options.",
  "organic fertilizer for tomatoes": "Well-rotted compost or poultry manure works well.",
  "weed control in maize": "Use pre-emergence herbicides or manual weeding.",
  "weed control in tomatoes": "Mulching helps reduce weeds and retain moisture.",
  "how to increase maize yield": "Use improved seeds, proper spacing, and adequate fertilizer."
};

/* 7 preset questions to show as buttons (order matters for UX) */
const PRESETS = [
  "How to grow maize",
  "Best fertilizer for maize",
  "How to water tomatoes",
  "How to control tomato blight",
  "Maize diseases",
  "Best soil for tomatoes",
  "How to increase maize yield",
  "pests in tomatoes",
  "organic fertilizer for maize",
  "organic fertilizer for tomatoes",
];

/* DOM nodes */
const chat = document.getElementById('chat');
const input = document.getElementById('input');
const send = document.getElementById('send');
const presetsContainer = document.getElementById('presets');

/* create preset buttons */
PRESETS.forEach(p => {
  const b = document.createElement('button');
  b.className = 'preset-btn';
  b.textContent = p;
  b.onclick = () => handleUser(p);
  presetsContainer.appendChild(b);
});

/* helper: add message bubble */
function addBubble(text, who='bot') {
  const div = document.createElement('div');
  div.className = 'msg ' + (who === 'user' ? 'user' : 'bot');
  div.textContent = text;
  // wrap in container to control alignment
  const container = document.createElement('div');
  container.style.display = 'flex';
  container.style.justifyContent = who === 'user' ? 'flex-end' : 'flex-start';
  container.appendChild(div);
  chat.appendChild(container);
  chat.scrollTop = chat.scrollHeight;
  return div;
}

/* typing bubble animation */
function showTyping() {
  const t = document.createElement('div');
  t.className = 'typing';
  t.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
  const container = document.createElement('div');
  container.style.display = 'flex';
  container.style.justifyContent = 'flex-start';
  container.appendChild(t);
  chat.appendChild(container);
  chat.scrollTop = chat.scrollHeight;
  return container;
}

/* speak text (voice) */
function speak(text) {
  try {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.95;
    u.pitch = 1;
    window.speechSynthesis.cancel(); // stop current
    window.speechSynthesis.speak(u);
  } catch (e) {
    console.warn("Speech failed", e);
  }
}

/* core handler */
function handleUser(raw) {
  const text = String(raw || input.value || '').trim();
  if (!text) return;
  // show user bubble
  addBubble(text, 'user');
  input.value = '';
  // typing indicator
  const typingNode = showTyping();
  // simulate variable "thinking" time based on message length
  const thinkingTime = 600 + Math.min(1800, text.length * 30);

  setTimeout(() => {
    // remove typing
    typingNode.remove();

    // find answer (case-insensitive lookup)
    const key = text.toLowerCase();
    const answer = responses[key] || "Sorry, I don't have that exact info yet. Try asking about planting, pests, or fertilizers.";

    // show bot message with fade-in
    addBubble(answer, 'bot');

    // speak
    speak(answer);
  }, thinkingTime);
}

/* UI events */
send.addEventListener('click', () => handleUser());
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleUser();
});

/* welcome message */
window.addEventListener('load', () => {
  const intro = "Hello, I am FarmBot — ask me about maize and tomatoes. Try one of the suggested questions below.";
  // small delay then show typing + intro
  setTimeout(() => {
    const t = showTyping();
    setTimeout(() => { t.remove(); addBubble(intro, 'bot'); speak(intro); }, 900);
  }, 400);
});
