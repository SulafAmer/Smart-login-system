var userNameInput = document.getElementById("userName");
var userEmailInput = document.getElementById("userEmail");
var userPasswordInput = document.getElementById("userPassword");
var signupBtn = document.getElementById("signupbtn");
var loginBtn = document.getElementById("loginbtn");
var signupLnk = document.getElementById("signuplink");
var loginLink = document.getElementById("signinlink");
var signupMsg = document.getElementById("signupmsg");
var loginMsg = document.getElementById("loginmsg");
var emailMsg = document.getElementById("emailmsg");
var signupResult = document.getElementById("signupResult");
var loginResult = document.getElementById("loginResult");
var authSection = document.getElementById("authSection");
var welcomeSection = document.getElementById("welcomeSection");
var welcomeMsg = document.getElementById("welcomeMsg");
var logoutBtn = document.getElementById("logoutbtn");

var usersInfo = [];

signupLnk.addEventListener("click", function(e){
  e.preventDefault();
  userNameInput.classList.remove("d-none");
  signupBtn.classList.remove("d-none");
  loginBtn.classList.add("d-none");
  signupMsg.classList.add("d-none");
  loginMsg.classList.remove("d-none");
  clearMsgs();
  clearInputs();
});

loginLink.addEventListener("click", function(e){
  e.preventDefault();
  userNameInput.classList.add("d-none");
  signupBtn.classList.add("d-none");
  loginBtn.classList.remove("d-none");
  signupMsg.classList.remove("d-none");
  loginMsg.classList.add("d-none");
  clearMsgs();
  clearInputs();
});

signupBtn.addEventListener("click", function(e){
  e.preventDefault();
  createAcc();
});

loginBtn.addEventListener("click", function(e){
  e.preventDefault();
  loginUser();
});

logoutBtn.addEventListener("click", function(){
  welcomeSection.classList.add("d-none");
  authSection.classList.remove("d-none");
  clearInputs();
  clearMsgs();
});

function createAcc(){
    clearMsgs();
    if(userNameInput.value=== "" || 
     userEmailInput.value=== "" || 
     userPasswordInput.value=== ""){
    signupResult.innerText = "All inputs are required!";
    signupResult.classList.remove("d-none", "text-success");
    signupResult.classList.add("text-danger");
    return;
  }
  if(validateForm(true)){
    if(localStorage.getItem("Users") != null){
      usersInfo = JSON.parse(localStorage.getItem("Users"));
    }

    var exists = false;
    for (var i = 0; i < usersInfo.length; i++) {
      if (usersInfo[i].Email === userEmailInput.value) {
        exists = true;
        break;
      }
    }

    if(exists){
      emailMsg.classList.remove("d-none");
    } else {
      var user = {
        Name: userNameInput.value,
        Email: userEmailInput.value,
        Password: userPasswordInput.value
      };
      usersInfo.push(user);
      localStorage.setItem("Users", JSON.stringify(usersInfo));

      signupResult.innerText = "Success";
      signupResult.classList.remove("d-none", "text-danger");
      signupResult.classList.add("text-success");
      clearInputs();
    }
  } else {
    signupResult.innerText = "Enter valid data!";
    signupResult.classList.remove("d-none", "text-success");
    signupResult.classList.add("text-danger");
  }
}

function loginUser(){
    clearMsgs();
    if(userEmailInput.value.trim() === "" || userPasswordInput.value.trim() === ""){
    loginResult.innerText = "All inputs are required!";
    loginResult.classList.remove("d-none", "text-success");
    loginResult.classList.add("text-danger");
    return;
  }
  if(validateForm(false)){
    if(localStorage.getItem("Users") != null){
      usersInfo = JSON.parse(localStorage.getItem("Users"));

      var found = null;
      for (var i = 0; i < usersInfo.length; i++) {
        if (
          usersInfo[i].Email === userEmailInput.value &&
          usersInfo[i].Password === userPasswordInput.value
        ) {
          found = usersInfo[i];
          break;
        }
      }
      if(found){
        authSection.classList.add("d-none");
        welcomeSection.classList.remove("d-none");
        welcomeMsg.innerText = "Welcome " + found.Name;
        clearInputs();
      } else {
        loginResult.innerText = "User not found";
        loginResult.classList.remove("d-none", "text-success");
        loginResult.classList.add("text-danger");
      }
    } else {
      loginResult.innerText = "No users registered yet!";
      loginResult.classList.remove("d-none", "text-success");
      loginResult.classList.add("text-danger");
    }
  } else {
    loginResult.innerText = "Invalid email or password!";
    loginResult.classList.remove("d-none", "text-success");
    loginResult.classList.add("text-danger");
  }
}

function validateForm(isSignup = false){
  var regex = {
    userName:/^[\w ]{3,100}$/,
    userEmail:/^[\w]{3,20}@(gmail|yahoo)\.com$/,
    userPassword:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  };

  if(isSignup){
    return regex.userName.test(userNameInput.value) &&
           regex.userEmail.test(userEmailInput.value) &&
           regex.userPassword.test(userPasswordInput.value);
  } else {
    return regex.userEmail.test(userEmailInput.value) &&
           regex.userPassword.test(userPasswordInput.value);
  }
}

function clearInputs(){
  userNameInput.value = "";
  userEmailInput.value = "";
  userPasswordInput.value = "";
}

function clearMsgs(){
  emailMsg.classList.add("d-none");
  signupResult.classList.add("d-none");
  loginResult.classList.add("d-none");
}
