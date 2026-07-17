document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const showRegister = document.getElementById("showRegister");
    const showLogin = document.getElementById("showLogin");
    const responseMessage = document.getElementById("responseMessage");
  
    showRegister.addEventListener("click", () => {
      loginForm.style.display = "none";
      registerForm.style.display = "block";
      responseMessage.innerText = "";
    });
  
    showLogin.addEventListener("click", () => {
      registerForm.style.display = "none";
      loginForm.style.display = "block";
      responseMessage.innerText = "";
    });
  
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
  
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
  
      const result = await response.json();
      responseMessage.innerText = result.message;
  
      if (result.success) {
        window.location.href = "index.html"; 
      }
    });
  
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("registerUsername").value.trim();
      const password = document.getElementById("registerPassword").value.trim();
      const confirmPassword = document.getElementById("confirmPassword").value.trim();
  
      if (password !== confirmPassword) {
        responseMessage.innerText = "Passwords don't match!";
        return;
      }
  
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = await response.json();
      responseMessage.innerText = result.message;
    });
  });
  
  
      const username = document.getElementById("loginUsername").value;
      const password = document.getElementById("loginPassword").value;
  
    
      /*if (username && password) {
        localStorage.setItem("username", username); 
        window.location.href = "index.html"; 
      } else {
        document.getElementById("responseMessage").textContent = "Invalid login credentials.";
      }   
   */
