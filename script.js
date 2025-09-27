const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const form = document.getElementById("signupForm");


emailInput.addEventListener("input", function () {
  const emailValue = emailInput.value.trim();

  if (emailValue.length >= 3 && emailValue.includes("@") && emailValue.includes(".")) {
     emailError.textContent = "All good to go!";
    emailError.classList.remove("error");
    emailError.classList.add("success");
  } else {
   emailError.textContent = "Make sure email is more than 3 characters and has @ and a .";
    emailError.classList.add("error");
    emailError.classList.remove("success");
  }
});


passwordInput.addEventListener("input", function () {
  const passwordValue = passwordInput.value.trim();

  if (passwordValue.length < 8) {
    passwordError.textContent = "Make sure password is more then 8 characters";
    passwordError.classList.add("error");
    passwordError.classList.remove("success");
  } else {
    passwordError.textContent = "All good to go!";
    passwordError.classList.remove("error");
    passwordError.classList.add("success");
  }
});


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const emailValid = emailError.classList.contains("success");
  const passwordValid = passwordError.classList.contains("success");

  if (!emailValid || !passwordValid) {
    alert("Please fix the errors before submitting.");
    return;
  }

  const confirmed = confirm("Are you sure you want to sign up?");
  if (confirmed) {
    alert("Successful signup!");
    form.reset();

    emailError.textContent = "";
    passwordError.textContent = "";
  } else {
    window.location.reload();
  }
});
