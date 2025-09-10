// StudyPath AI Web Application Logic
document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const splashScreen = document.getElementById("splash-screen");
  const authSection = document.getElementById("auth-section");
  const loginFormDiv = document.getElementById("login-form");
  const signupFormDiv = document.getElementById("signup-form");
  const resetFormDiv = document.getElementById("reset-form");
  const examSelectionSection = document.getElementById("exam-selection");
  const examFormSection = document.getElementById("exam-form-section");
  const recommendationsSection = document.getElementById("recommendations-section");

  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const resetForm = document.getElementById("resetForm");
  const examForm = document.getElementById("examForm");

  const togglePasswordBtn = document.getElementById("togglePassword");

  // Controls for showing/hiding midterm fields
  const midtermFieldset = document.getElementById("midterm-fieldset");
  const examFormTitle = document.getElementById("exam-form-title");

  // Data holders
  let currentUser = null;
  let examType = null;
  let mockUserDB = [
    { username: "demo", password: "demo", email: "demo@studypath.ai" }
  ];

  // Splash screen timeout (3 seconds)
  setTimeout(() => {
    splashScreen.classList.add("hidden");
    authSection.classList.remove("hidden");
    showLogin();
  }, 3000);

  // Utility Functions
  function showLogin() {
    loginFormDiv.classList.remove("hidden");
    signupFormDiv.classList.add("hidden");
    resetFormDiv.classList.add("hidden");
  }

  function showSignup() {
    signupFormDiv.classList.remove("hidden");
    loginFormDiv.classList.add("hidden");
    resetFormDiv.classList.add("hidden");
  }

  function showReset() {
    resetFormDiv.classList.remove("hidden");
    loginFormDiv.classList.add("hidden");
    signupFormDiv.classList.add("hidden");
  }

  function showExamSelection() {
    authSection.classList.add("hidden");
    examSelectionSection.classList.remove("hidden");
  }

  function showExamForm() {
    examSelectionSection.classList.add("hidden");
    examFormSection.classList.remove("hidden");
  }

  function showRecommendations() {
    examFormSection.classList.add("hidden");
    recommendationsSection.classList.remove("hidden");
  }

  // Toggle Password Visibility
  togglePasswordBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const pwdInput = document.getElementById("password");
    if (pwdInput.type === "password") {
      pwdInput.type = "text";
      togglePasswordBtn.textContent = "Hide";
    } else {
      pwdInput.type = "password";
      togglePasswordBtn.textContent = "Show";
    }
  });

  // Event Listeners for showing forms
  document.getElementById("showSignupBtn").addEventListener("click", () => {
    showSignup();
  });

  document.getElementById("showLoginBtn").addEventListener("click", () => {
    showLogin();
  });

  document.getElementById("showResetBtn").addEventListener("click", () => {
    showReset();
  });

  document.getElementById("backToLoginBtn").addEventListener("click", () => {
    showLogin();
  });

  // Login Form Submit
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
      alert("Both username and password are required.");
      return;
    }

    // Simple mock check
    const user = mockUserDB.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      alert("Invalid username or password.");
      return;
    }

    currentUser = user;
    showExamSelection();
  });

  // Signup Form Submit (mock)
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const username = document.getElementById("signupUsername").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("termsCheck").checked;

    if (!email || !username || !password || !confirmPassword) {
      alert("Please fill all fields.");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    if (!terms) {
      alert("Please agree to the Terms & Conditions.");
      return;
    }
    if (mockUserDB.some((u) => u.username === username)) {
      alert("Username already taken.");
      return;
    }

    mockUserDB.push({ username, password, email });
    alert("Signup successful! Please login.");
    showLogin();
  });

  // Reset Form Submit (mock)
  resetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("resetUsername").value.trim();
    const email = document.getElementById("resetEmail").value.trim();
    const newPassword = document.getElementById("newPassword").value;
    const confirmNewPassword = document.getElementById("confirmNewPassword").value;

    if (!username || !email || !newPassword || !confirmNewPassword) {
      alert("Please fill all fields.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      alert("Passwords do not match.");
      return;
    }

    const userIndex = mockUserDB.findIndex(
      (u) => u.username === username && u.email === email
    );
    if (userIndex < 0) {
      alert("Username and Email do not match.");
      return;
    }

    mockUserDB[userIndex].password = newPassword;
    alert("Password reset successful! Please login.");
    showLogin();
  });

  // Exam Selection Buttons
  document.getElementById("oneExamBtn").addEventListener("click", () => {
    examType = "ut1";
    midtermFieldset.classList.add("hidden");
    examFormTitle.textContent = "Enter UT-1 Exam Marks";
    showExamForm();
  });

  document.getElementById("twoExamBtn").addEventListener("click", () => {
    examType = "ut1_mt";
    midtermFieldset.classList.remove("hidden");
    examFormTitle.textContent = "Enter UT-1 and Mid-term Exam Marks";
    showExamForm();
  });

  // Back button on Exam Form
  document
    .getElementById("backToExamSelection")
    .addEventListener("click", () => {
      examFormSection.classList.add("hidden");
      examSelectionSection.classList.remove("hidden");
    });

  // Exam Form Submit
  examForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Collect inputs
    const inputs = {
      eng: Number(document.getElementById("eng").value),
      lang: Number(document.getElementById("lang").value),
      science: Number(document.getElementById("science").value),
      math: Number(document.getElementById("math").value),
      ssc: Number(document.getElementById("ssc").value),
      hoursStudied: Number(document.getElementById("hoursStudied").value),
      samplePapers: Number(document.getElementById("samplePapers").value),
      targetMarks: Number(document.getElementById("targetMarks").value),
    };

    if (examType === "ut1_mt") {
      inputs.engMid = Number(document.getElementById("engMid").value) || 0;
      inputs.langMid = Number(document.getElementById("langMid").value) || 0;
      inputs.scienceMid = Number(document.getElementById("scienceMid").value) || 0;
      inputs.mathMid = Number(document.getElementById("mathMid").value) || 0;
      inputs.sscMid = Number(document.getElementById("sscMid").value) || 0;
    }

    // Basic validation
    for (const key in inputs) {
      if (typeof inputs[key] === "number" && (isNaN(inputs[key]) || inputs[key] < 0)) {
        alert(`Invalid value for ${key}`);
        return;
      }
    }

    // Mock prediction: weighted score based on study metrics
    const predictedMark =
      0.4 * inputs.hoursStudied +
      0.3 * ((inputs.eng + inputs.lang + inputs.science + inputs.math + inputs.ssc) / 5) +
      0.3 * inputs.samplePapers * 8;

    // Show predicted marks and mock recommendations
    document.getElementById("predictedMarks").textContent = `Predicted Marks: ${predictedMark.toFixed(2)} %`;

    const recommendationsList = document.getElementById("recommendationsList");
    recommendationsList.innerHTML = "";

    const recs = [];

    if (predictedMark < inputs.targetMarks) {
      recs.push("Increase your daily study hours to improve performance.");
      recs.push("Focus more on sample question papers practice.");
      recs.push("Review your previous exam performance and identify weak areas.");
      recs.push("Maintain a consistent study schedule.");
      recs.push("Practice more mock tests before the actual exam.");
    } else {
      recs.push("You're on track to meet or exceed your target! Keep it up!");
    }

    recs.forEach((rec) => {
      const li = document.createElement("li");
      li.textContent = rec;
      recommendationsList.appendChild(li);
    });

    showRecommendations();
  });

  // Restart and Logout buttons
  document.getElementById("restartBtn").addEventListener("click", () => {
    recommendationsSection.classList.add("hidden");
    examSelectionSection.classList.remove("hidden");
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    location.reload();
  });
});
