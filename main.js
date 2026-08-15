// let user = " yosef shipl ";
// console.log(user.charAt(2));
// console.log(user[3]);
// console.log(user.trim() .length);
// console.log(user.trim());
// console.log(user.toUpperCase());
// console.log(user.toLowerCase());
// console.log(user.repeat(5));


let input = document.getElementById("input");

function writeNumber(value) {
    input.value += value;
}

function clearInput() {
    input.value = "";
}

function deleteNumber() {
    input.value = input.value.slice(0, -1);
}

function calculate() {
    try {
        input.value = eval(input.value);
    } catch {
        input.value = "Error";
    }
}

// تشغيل الحساب بالـ Enter
input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        calculate();
    }
});
function allowCalculatorKeys(event) {

    let allowedKeys = [
        "0", "1", "2", "3", "4",
        "5", "6", "7", "8", "9",
        "+", "-", "*", "/", "%",
        ".", "Enter", "Backspace",
        "Delete", "ArrowLeft", "ArrowRight"
    ];

    if (!allowedKeys.includes(event.key)) {
        event.preventDefault();
    }
}
