function checkDate(){

let password="17/10/25";

let input=
document
.getElementById("dateInput")
.value;

if(input===password){

document
.getElementById("login")
.style.display="none";

document
.getElementById("secret")
.style.display="flex";

document
.getElementById("box")
.classList
.add("expand");

}

else{

alert(
"Wrong date ❤️"
);

}

}