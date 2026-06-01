function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email === "" || password === "") {
    document.getElementById("message").innerHTML =
      "Please enter email and password";
    return;
  }

  document.getElementById("message").innerHTML = "Login Successful";
}
