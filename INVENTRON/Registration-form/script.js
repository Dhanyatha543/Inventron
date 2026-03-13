const form = document.getElementById("registrationForm");
const message = document.getElementById("message");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const passwordStrength = document.getElementById("passwordStrength");
const passwordMatch = document.getElementById("passwordMatch");
const togglePassword = document.querySelector(".toggle-password");

function updatePasswordStrength(value) {
  const strength = getPasswordStrength(value);
  const strengthName = { 0: "Too short", 1: "Weak", 2: "Medium", 3: "Strong" }[strength];
  const strengthColor = ["var(--error)", "#f6e05e", "#63b3ed", "#68d391"][strength];

  passwordStrength.querySelector("span").textContent = strengthName;
  passwordStrength.style.color = strengthColor;

  passwordInput.classList.toggle("valid", strength === 3);
  passwordInput.classList.toggle("invalid", strength < 2);
}

function getPasswordStrength(value) {
  if (!value || value.length < 6) return 0;

  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/[0-9]/.test(value) && /[^A-Za-z0-9]/.test(value)) score++;

  return score;
}

function updatePasswordMatch() {
  const match = passwordInput.value && passwordInput.value === confirmInput.value;

  passwordMatch.textContent = match ? "Passwords match" : "Passwords must match.";
  passwordMatch.className = match ? "field-hint success" : "field-hint error";

  confirmInput.classList.toggle("valid", match);
  confirmInput.classList.toggle("invalid", !match);

  return match;
}

function togglePasswordVisibility() {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  confirmInput.type = isHidden ? "text" : "password";
  togglePassword.textContent = isHidden ? "Hide" : "Show";
  togglePassword.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
}

passwordInput.addEventListener("input", () => {
  updatePasswordStrength(passwordInput.value);
  updatePasswordMatch();
});

confirmInput.addEventListener("input", updatePasswordMatch);

togglePassword.addEventListener("click", togglePasswordVisibility);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    message.textContent = "Please fill out all required fields correctly.";
    message.className = "error";
    form.reportValidity();
    return;
  }

  if (!updatePasswordMatch()) {
    message.textContent = "Passwords do not match.";
    message.className = "error";
    return;
  }

  const data = new FormData(form);
  const formData = Object.fromEntries(data.entries());

  message.textContent = "Registration complete! Redirecting...";
  message.className = "success";

  // Simulate an API call / redirect.
  setTimeout(() => {
    message.textContent = "Thank you, " + formData.fullName + "!";
    form.reset();
    updatePasswordStrength("");
    updatePasswordMatch();
  }, 900);
});
