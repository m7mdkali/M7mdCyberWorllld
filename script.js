function login(){

let user = document.getElementById("user").value;
let pass = document.getElementById("pass").value;

if(user !== "" && pass !== ""){
    
    localStorage.setItem("username", user);
    window.location.href = "dashboard.html";

}else{
    alert("Please enter Username and Password");
}

}
function checkPassword(){

let pass = document.getElementById("password").value;
let result = document.getElementById("result");

let score = 0;

if(pass.length >= 8) score++;
if(/[A-Z]/.test(pass)) score++;
if(/[0-9]/.test(pass)) score++;
if(/[!@#$%^&*]/.test(pass)) score++;

if(score <= 1){
result.innerHTML = "❌ Weak Password";
}
else if(score <= 3){
result.innerHTML = "⚠ Medium Password";
}
else{
result.innerHTML = "✅ Strong Password";
}

}
function phishingCorrect(){
document.getElementById("phishingResult").innerHTML =
"✅ Correct! Fake domain used (paypa1)";
}

function phishingWrong(){
document.getElementById("phishingResult").innerHTML =
"❌ Wrong Answer. This is a phishing email.";
}
window.onload = function(){

let user = localStorage.getItem("username");

if(document.getElementById("reportUser")){
document.getElementById("reportUser").innerHTML = user;
}

}
window.onload = function(){

let user = localStorage.getItem("username");

if(document.getElementById("welcomeUser")){
document.getElementById("welcomeUser").innerHTML =
"Welcome, " + user;
}

if(document.getElementById("reportUser")){
document.getElementById("reportUser").innerHTML = user;
}

}