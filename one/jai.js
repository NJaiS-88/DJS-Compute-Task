const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("one");
const closebutton = document.getElementById("close");
hamburger.addEventListener("click", () => {
    menu.style.display = "block";
    hamburger.style.display="none";
});
closebutton.addEventListener("click", () => {
    menu.style.display = "none";
    hamburger.style.display="block";
})