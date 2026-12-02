let textContainer = document.getElementById("text-container");

document.getElementById("colorchange").addEventListener("click", function () {
    let color = document.getElementById("colorbox").value;
    textContainer.style.color = color;
});

document.getElementById("fontsize").addEventListener("input", function () {
    textContainer.style.fontSize = this.value + "px";
});

document.getElementById("underline").addEventListener("click", function () {
    textContainer.style.textDecoration =
        textContainer.style.textDecoration === "underline" ? "none" : "underline";
});

document.getElementById("italic").addEventListener("click", function () {
    textContainer.style.fontStyle =
        textContainer.style.fontStyle === "italic" ? "normal" : "italic";
});

document.getElementById("bold").addEventListener("click", function () {
    textContainer.style.fontWeight =
        textContainer.style.fontWeight === "bold" ? "normal" : "bold";
});

document.getElementById("list").addEventListener("change", function () {
    textContainer.style.fontFamily = this.value;
});

document.getElementById("getstyle").addEventListener("click", function () {
    let color = document.getElementById("colorbox").value || "black";

    let css = `color: ${textContainer.style.color || color};
font-size: ${textContainer.style.fontSize || "55px"};
font-family: ${textContainer.style.fontFamily || "sans-serif"};
text-decoration: ${textContainer.style.textDecoration || "none"};
font-style: ${textContainer.style.fontStyle || "normal"};
font-weight: ${textContainer.style.fontWeight || "normal"};`;

    document.getElementById("css-props").textContent = css;
});