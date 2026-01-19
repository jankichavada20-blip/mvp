function showPass(){
 let p=document.querySelector("input[type='password']");
 p.type = p.type==="password" ? "text":"password";
}

function login(){
 let email=document.getElementById("loginEmail").value;
 let pass=document.getElementById("loginPass").value;

 if(email && pass){
   window.location.href="dashboard.html";
 }else{
   alert("Enter Email & Password");
 }
}

function register(){
 alert("Account Created Successfully!");
 window.location.href="login.html";
}