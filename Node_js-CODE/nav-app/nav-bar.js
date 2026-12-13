const btn = document.querySelector("li");

btn.addEventListener("mouseenter", function() {
    btn.style.left = "-100px";
});

btn.addEventListener("mouseleave", function() {
    btn.style.left = "0px";
});