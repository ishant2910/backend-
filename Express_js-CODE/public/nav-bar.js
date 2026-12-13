const btn = document.querySelectorAll("li");

btn.forEach((item) => {

    item.addEventListener("mouseenter", function() {
        item.style.left = "15px";
    });

    item.addEventListener("mouseleave", function() {
        item.style.left = "0px";
    });

});