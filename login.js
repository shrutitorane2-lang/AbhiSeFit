const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formStatus = document.getElementById("formStatus");

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function setError(input, errorElement, message) {
  input.classList.add("invalid");
  input.setAttribute("aria-invalid", "true");
  errorElement.textContent = message;
}

function clearError(input, errorElement) {
  input.classList.remove("invalid");
  input.removeAttribute("aria-invalid");
  errorElement.textContent = "";
}

if (form && emailInput && passwordInput && emailError && passwordError && formStatus) {
  emailInput.addEventListener("input", () => {
    clearError(emailInput, emailError);
  });

  passwordInput.addEventListener("input", () => {
    clearError(passwordInput, passwordError);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();
    let hasError = false;

    formStatus.textContent = "";
    formStatus.classList.remove("is-success");

    clearError(emailInput, emailError);
    clearError(passwordInput, passwordError);

    if (!isValidEmail(emailValue)) {
      setError(emailInput, emailError, "Please enter a valid email address.");
      hasError = true;
    }

    if (!passwordValue) {
      setError(passwordInput, passwordError, "Password cannot be empty.");
      hasError = true;
    }

    if (hasError) {
      return;
    }

    formStatus.textContent = "Login successful. Redirecting to home...";
    formStatus.classList.add("is-success");
    form.reset();

    setTimeout(() => {
      window.location.href = "index.html";
    }, 700);
  });
}
