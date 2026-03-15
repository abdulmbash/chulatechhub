
function showSection(id){
document.querySelectorAll("section").forEach(s=>s.classList.add("hidden"))
document.getElementById(id).classList.remove("hidden")
}

let users = JSON.parse(localStorage.getItem("chula_users")) || []

function generateCode(){
return "CHULA" + Math.floor(Math.random()*100000)
}

document.getElementById("registerForm").addEventListener("submit",function(e){

e.preventDefault()

let name=document.getElementById("name").value
let email=document.getElementById("email").value
let village=document.getElementById("village").value
let referral=document.getElementById("referral").value
let password=document.getElementById("password").value

let myCode = generateCode()

let user={name,email,village,password,referral,myCode}

users.push(user)

localStorage.setItem("chula_users",JSON.stringify(users))

document.getElementById("registerMsg").innerText="Registered! Your referral code: "+myCode

})

document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault()

let email=document.getElementById("loginEmail").value
let password=document.getElementById("loginPassword").value

let user=users.find(u=>u.email===email && u.password===password)

if(user){

document.getElementById("loginMsg").innerText="Welcome "+user.name

loadAdmin()

showSection("admin")

}else{

document.getElementById("loginMsg").innerText="Login failed"

}

})

function loadAdmin(){

document.getElementById("totalUsers").innerText=users.length

let list=document.getElementById("memberList")

list.innerHTML=""

users.forEach(u=>{

let li=document.createElement("li")

li.textContent=u.name+" | "+u.village+" | Referral: "+u.referral

list.appendChild(li)

})

}
