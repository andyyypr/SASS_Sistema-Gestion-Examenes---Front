const form = document.getElementById("registerForm");

const errorText = document.getElementById("error");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("username").value;

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  try {
    const response = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      errorText.textContent = data.message;
      return;
    }

    // guardar token
    localStorage.setItem("token", data.token);

    // redirigir
    window.location.href = "loguin.html";
  } catch (error) {
    errorText.textContent = "Server error";
  }
});
