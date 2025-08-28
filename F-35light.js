// Login/Authentication function
function login(event) {
    event.preventDefault();
  
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
  
    // Example credentials
    const validUsername = "admin";
    const validPassword = "f35power";
  
    if (username === validUsername && password === validPassword) {
      alert("✅ Login successful. Welcome, " + username + "!");
      toggleLoginModal();
    } else {
      alert("❌ Invalid username or password.");
    }
  
    return false;
  }
  
  // Toggle Login/Register modal visibility
  function toggleLoginModal() {
    const modal = document.getElementById("loginModal");
    if (modal.style.display === "flex") {
      modal.style.display = "none";
    } else {
      modal.style.display = "flex";
      modal.style.justifyContent = "center";
      modal.style.alignItems = "center";
    }
  }
  
  // Ask the user to choose their favorite fighter
  function askFighter() {
    const answer = prompt("What's the best fighter for you?");
    if (!answer) return;
  
    switch (answer.trim().toUpperCase()) {
      case "F-16":
        alert("🛩️ It's a good fighter.");
        break;
      case "RAVAL":
        alert("⚔️ It's more powerful than the F-16.");
        break;
      case "MIG-39":
        alert("⚠️ It's weaker than the Raval.");
        break;
      case "F-35":
        alert("🚀 It's the best fighter of all!");
        break;
      case "F-22":
        alert("💨 It's faster than all others.");
        break;
      default:
        alert("🤔 That's a unique choice!");
    }
  }
  