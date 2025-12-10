const API = "http://localhost:5000/api";

// SAFE element getters
const emailInput = document.getElementById("email") || { value: "" };
const passwordInput = document.getElementById("password") || { value: "" };

// LOGIN
async function login() {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) return alert("Please enter email & password");

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("userId", data.userId);
window.location.href = "dashboard.html";
  } else {
    alert(data.error || "Login failed");
  }
}

// SIGNUP
async function signup() {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) return alert("Enter email & password");

  const res = await fetch(`${API}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  alert(data.message || "Signup complete!");
window.location.href = "login.html";
}

// SEND LETTER
async function sendLetter() {
  const recipientEmail = document.getElementById("recipientEmail");
  const deliveryDate = document.getElementById("deliveryDate");
  const message = document.getElementById("message");
  const media = document.getElementById("media");

  if (!recipientEmail || !deliveryDate || !message) {
    return alert("Some fields are missing!");
  }

  const formData = new FormData();
  formData.append("userId", localStorage.getItem("userId"));
  formData.append("recipientEmail", recipientEmail.value);
  formData.append("deliveryDate", deliveryDate.value);
  formData.append("message", message.value);

  if (media.files[0]) {
    formData.append("media", media.files[0]);
  }

  await fetch(`${API}/letters/send`, {
    method: "POST",
    body: formData
  });

  alert("🎉 Your letter to the future has been scheduled!");
}

// DASHBOARD LOADING
if (location.pathname.includes("dashboard.html")) {
  const userId = localStorage.getItem("userId");

  fetch(`${API}/letters/${userId}`)
    .then(res => res.json())
    .then(data => {
      const lettersBox = document.getElementById("letters");

      if (!lettersBox) return;

      lettersBox.innerHTML = data.length
        ? data.map(l =>
            `<div class="letter">
               <b>${l.recipient_email}</b> - ${l.status}
             </div>`
          ).join("")
        : "<p>No letters yet.</p>";
    });
}

