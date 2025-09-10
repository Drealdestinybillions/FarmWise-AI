document.getElementById("checkBtn").addEventListener("click", function () {
  const symptoms = document.getElementById("symptomInput").value.trim();
  const resultBox = document.getElementById("result");
  const diagnosisText = document.getElementById("diagnosis");
  const tipsText = document.getElementById("tips");

  if (!symptoms) {
    alert("Please enter your symptoms.");
    return;
  }

  // Simulated responses
  const simulatedResponses = [
    {
      match: ["fever", "cough", "weakness"],
      diagnosis: "You may have malaria or a viral infection.",
      tips: "Drink plenty of fluids, rest, and see a doctor for a proper test."
    },
    {
      match: ["stomach pain", "diarrhea"],
      diagnosis: "Possible food poisoning or stomach infection.",
      tips: "Stay hydrated, avoid solid food for a few hours, and consult a health worker."
    },
    {
      match: ["headache", "dizziness"],
      diagnosis: "Possible dehydration or low blood sugar.",
      tips: "Drink water, rest in a cool place, and eat light meals."
    }
  ];

  let found = simulatedResponses.find(r => 
    r.match.some(m => symptoms.toLowerCase().includes(m))
  );

  if (!found) {
    found = {
      diagnosis: "Unable to determine. Please consult a health professional.",
      tips: "Keep track of your symptoms and seek medical advice."
    };
  }

  diagnosisText.textContent = found.diagnosis;
  tipsText.textContent = found.tips;

  resultBox.classList.remove("hidden");
});
