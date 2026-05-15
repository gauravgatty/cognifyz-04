const app = document.getElementById("app");

// ROUTING
window.addEventListener("load", router);
window.addEventListener("hashchange", router);

function router() {
  if (location.hash === "#success") {
    renderSuccess();
  } else {
    renderForm();
  }
}

// FORM UI
function renderForm() {
  app.innerHTML = `
    <h2>Register</h2>

    <form id="form">

      <div class="input-group">
        <input type="text" id="name" required>
        <label>Name</label>
        <small id="nameError"></small>
      </div>

      <div class="input-group">
        <input type="email" id="email" required>
        <label>Email</label>
        <small id="emailError"></small>
      </div>

      <div class="input-group">
        <input type="password" id="password" required>
        <label>Password</label>
        <small id="passwordError"></small>
      </div>

      <div id="strength"></div>

      <button type="submit">Submit</button>
    </form>
  `;

  attachEvents();
}

// EVENTS + VALIDATION
function attachEvents() {
  const form = document.getElementById("form");

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const strength = document.getElementById("strength");

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  // PASSWORD STRENGTH
  password.addEventListener("input", () => {
    const val = password.value;

    if (val.length < 6) {
      strength.textContent = "Weak";
      strength.style.color = "red";
    } else if (val.match(/[A-Z]/) && val.match(/[0-9]/)) {
      strength.textContent = "Strong";
      strength.style.color = "lime";
    } else {
      strength.textContent = "Medium";
      strength.style.color = "orange";
    }
  });

  // SUBMIT
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;

    if (name.value.trim() === "") {
      nameError.textContent = "Name is required";
      valid = false;
    } else {
      nameError.textContent = "";
    }

    if (!email.value.match(emailPattern)) {
      emailError.textContent = "Invalid email";
      valid = false;
    } else {
      emailError.textContent = "";
    }

    if (password.value.length < 6) {
      passwordError.textContent = "Minimum 6 characters required";
      valid = false;
    } else {
      passwordError.textContent = "";
    }

    if (valid) {
      location.hash = "#success";
    }
  });
}

// SUCCESS PAGE
function renderSuccess() {
  app.innerHTML = `
    <h2>Form Submitted Successfully</h2>
    <div class="success-icon">🎉</div>
    <button onclick="goHome()">Go Back</button>
  `;
}

// BACK
function goHome() {
  location.hash = "#home";
}