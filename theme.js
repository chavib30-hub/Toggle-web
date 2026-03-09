const togg = document.querySelector('#hero');
let curr = "light";
togg.addEventListener("click", () => {
    if (curr == "light") {
        curr = "dark"
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

    }
    else {
        curr = "light"
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    }
});