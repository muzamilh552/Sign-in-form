let email = document.querySelector("#email");
let emailErr = document.querySelector("#emailErr");
let password = document.querySelector("#password");
let passwordErr = document.querySelector("#passwordErr");
let btnSignIn = document.querySelector("#btnSignIn");
let btnFacebook = document.querySelector("#btnFacebook");
let btnGoogle = document.querySelector("#btnGoogle");
let eyeIcon = document.querySelector(".pasword");

// Check Email UpperCase Function Validity Start
let checkEmailUppercase = /[A-Z]+/;
let checkEmaillowercase = /[a-z]+/;
let checkEmaillNo = /[0-9]+/;
let checkEmaillSymbol = /(?=[^@]+@[^@]+$)/;
let checkEmaillDot = /[\.]/;
let checkEmaillDomain = /[a-z]{2,3}$/;

function checkEmailValidity() {
  if (email.value.trim() === "") {
    emailErr.innerText = "Can't be empty";
    emailErr.style.color = "red";
    return false;
  } else if (!checkEmailUppercase.test(email.value)) {
    emailErr.innerText = "Email must have uppercase letter (A-Z)";
    emailErr.style.color = "red";
    return false;
  } else if (!checkEmaillowercase.test(email.value)) {
    emailErr.innerText = "Email must contain Lowercase letter (a-z)";
    emailErr.style.color = "red";
    return false;
  } else if (!checkEmaillNo.test(email.value)) {
    emailErr.innerText = "Email must contain Digits (0-9)";
    email.style.color = "red";
    return false;
  } else if (!checkEmaillSymbol.test(email.value)) {
    emailErr.innerText = "Symbol @ is required";
    emailErr.style.color = "red";
    return false;
  } else if (!checkEmaillDot.test(email.value)) {
    emailErr.innerText = "Symbol . (Dot) is required";
    emailErr.style.color = "red";
    return false;
  } else if (!checkEmaillDomain.test(email.value)) {
    emailErr.innerText = "Domain must have required";
    emailErr.style.color = "red";
    return false;
  } else {
    emailErr.innerText = "";
    emailErr.style.color = "";
    localStorage.setItem("email", email.value);
    let getEmail = localStorage.getItem("email");
    console.log("User Email :", getEmail);
    return true;
  }
}

// Password Lowercase Function Start
let passwordLowercase = /(?=.*[a-z])/;
let passwordUppercase = /(?=.*[A-Z])/;
let passwordDigit = /(?=.*\d)/;
let passwordSpecialCharacter = /(?=.*[^A-Za-z0-9])/;
let passwordLength = /.{8,}/;
function checkPasswordValidity() {
  if (password.value.trim() === "") {
    passwordErr.innerText = "Can't be empty";
    passwordErr.style.color = "red";
    return false;
  } else if (!passwordLowercase.test(password.value)) {
    passwordErr.innerText = "Password must have one Lowercase Letter(a-z)";
    passwordErr.style.color = "red";
    return false;
  } else if (!passwordUppercase.test(password.value)) {
    passwordErr.innerText = "Password must have one Uppercase Letter(A-Z)";
    passwordErr.style.color = "red";
    return false;
  } else if (!passwordDigit.test(password.value)) {
    passwordErr.innerText = "Password must have one Digit(0-9)";
    passwordErr.style.color = "red";
    return false;
  } else if (!passwordSpecialCharacter.test(password.value)) {
    passwordErr.innerText = "Password must have one Special Character";
    passwordErr.style.color = "red";
    return false;
  } else if (!passwordLength.test(password.value)) {
    passwordErr.innerText = "At least 8 character required";
    passwordErr.style.color = "red";
    return false;
  } else {
    passwordErr.innerText = "";
    passwordErr.style.color = "";
    localStorage.setItem("password", password.value);
    let getPassword = localStorage.getItem("password");
    console.log("User Password :", getPassword);
    return true;
  }
}

eyeIcon.addEventListener("click", (evt) => {
  if (password.type === "password") {
    password.type = "text";
  } else {
    password.type = "password";
  }
});
btnSignIn.addEventListener("click", (evt) => {
  evt.preventDefault();
  checkEmailValidity();
  checkPasswordValidity();
});

btnGoogle.addEventListener("click", (evt) => {
  evt.preventDefault();
  window.location.href = "https://accounts.google.com";
});

btnFacebook.addEventListener("click", (evt) => {
  evt.preventDefault();
  window.location.href = "https://www.facebook.com/";
});
