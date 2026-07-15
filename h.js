const show1 = document.getElementById("show1");
const show2 = document.getElementById("show2");

show1.src = localStorage.getItem("image1");
show2.src = localStorage.getItem("image2");
const love = Math.floor(Math.random() * 101);

document.getElementById("love").innerHTML = love + "%";