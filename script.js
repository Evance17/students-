// Hardcoded users (since no database)
const users = [
{
regno:"2023-01-001",
password:"1234"
},
{
regno:"2023-01-002",
password:"abcd"
}
];

function loginUser(){

let reg = document.getElementById("regno").value;
let pass = document.getElementById("password").value;

for(let i=0;i<users.length;i++){

if(users[i].regno === reg && users[i].password === pass){

localStorage.setItem("loggedIn", "true");
alert("Login successful");
window.location.href="borrow.html";
return false;

}

}

document.getElementById("message").innerHTML="Invalid Registration Number or Password";
return false;
}


function checkLogin(){

if(localStorage.getItem("loggedIn") !== "true"){

alert("Please login first");
window.location.href="index.html";

}

}

function borrowBook(book){

document.getElementById("borrowMessage").innerHTML =
"You have borrowed: " + book;

}