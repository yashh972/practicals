function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let roll = document.getElementById("roll").value.trim();
  let dept = document.getElementById("dept").value;

  // Empty field check
  if (!name || !email || !password || !roll || !dept) {
    alert("⚠️ Please fill all fields!");
    return false;
  }

  // Name validation
  if (!/^[A-Za-z ]+$/.test(name)) {
    alert("Name should contain only letters!");
    return false;
  }

  // Email validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address!");
    return false;
  }

  // Password validation
  if (password.length < 6) {
    alert("Password must be at least 6 characters long!");
    return false;
  }

  // Roll number validation
  if (!/^[0-9]+$/.test(roll)) {
    alert("Roll number must contain only digits!");
    return false;
  }

  alert("✅ Registration Successful!");
  return true;
}
