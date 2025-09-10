const imageUpload = document.getElementById('image-upload');
const preview = document.getElementById('preview');
const diagnoseBtn = document.getElementById('diagnose-btn');
const resultText = document.getElementById('result-text');

// Show uploaded image
imageUpload.addEventListener('change', function (e) {
  const file = e.target.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      preview.src = event.target.result;
      preview.style.display = 'block';
    }
    reader.readAsDataURL(file);
  }
});

// Diagnose crop
diagnoseBtn.addEventListener('click', function () {
  // Prevent diagnosis if no image
  if (!imageUpload.files[0]) {
    alert("Please upload a crop image before diagnosing.");
    return;
  }

  // Show processing state
  resultText.textContent = "Analyzing crop image...";
  resultText.style.color = "#ffa500"; // orange for processing
  diagnoseBtn.disabled = true;
  diagnoseBtn.textContent = "Processing...";

  // Simulate AI analysis delay
  setTimeout(() => {
    let diagnosis = Math.random() < 0.5 ? "Healthy" : "Disease Detected";

    // Update result styling
    if (diagnosis === "Healthy") {
      resultText.style.color = "green";
    } else {
      resultText.style.color = "red";
    }
    resultText.textContent = `Diagnosis: ${diagnosis}`;

    // Reset button state
    diagnoseBtn.disabled = false;
    diagnoseBtn.textContent = "Diagnose";

    // Recommend FarmBot if diseased
    if (diagnosis === "Disease Detected") {
      setTimeout(() => {
        if (confirm("This crop seems diseased. Would you like to get treatment advice from FarmBot?")) {
          window.location.href = "farmchatbot.html";
        }
      }, 800);
    }
  }, 2000); // 2-second "AI processing" delay
});

