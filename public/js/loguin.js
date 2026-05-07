const form = document.getElementById("loginForm");
const errorText = document.getElementById("error");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    // ❌ si falla login
    if (!res.ok) {
      errorText.textContent = data.message;
      return;
    }

    // 🔐 guardar token
    localStorage.setItem("token", data.token);

    // 🚀 redirigir
    window.location.href = "dashboard.html";
  } catch (err) {
    errorText.textContent = "Server error";
  }
});

const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}
