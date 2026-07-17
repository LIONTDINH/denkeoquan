const lantern = document.querySelector(".lantern");

lantern.addEventListener("mouseover", function () {
    lantern.style.animationPlayState = "paused";
});

lantern.addEventListener("mouseout", function () {
    lantern.style.animationPlayState = "running";
});