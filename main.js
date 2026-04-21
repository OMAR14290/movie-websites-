
const img = document.getElementById("img");

const section = document.querySelector(".cc")       
const Loadmorebtn = document.getElementById('LOADMORE');

img.addEventListener('click', function change(){
     window.location.href = "moviepage.html";
})

Loadmorebtn.addEventListener('click', () =>{
     section.style.display = "block";
})