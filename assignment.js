let num = 0;
const number = document.getElementById("number");
const sticker = document.getElementById("sticker");

function updateSticker() {
    const stickers = {
        10: "😍",
        20: "👉",
        30: "🙏",
        40: "👌 ",
        50: "👋",
        100: "👑"
    };


    sticker.textContent = stickers[num] || "";
}

document.getElementById("inc").onclick = function () {
    num++;
    number.textContent = num;
    updateSticker();
};

document.getElementById("dec").onclick = function () {
    if (num > 0) {
        num--;
        number.textContent = num;
        updateSticker();
    }
};

document.getElementById("reset").onclick = function () {
    num = 0;
    number.textContent = num;
    sticker.textContent = "";
};
