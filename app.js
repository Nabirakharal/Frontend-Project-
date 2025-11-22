let inputBox = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');

let string = "";

buttons.forEach(btn => {
    btn.addEventListener("click", (b) => {

        let value = b.target.innerText;

        // = button
        if (value === "=") {
            try {
                string = String(eval(string));
                inputBox.value = string;
            } catch {
                inputBox.value = "Error";
            }
        }

        // AC button
        else if (value === "AC") {
            string = "";
            inputBox.value = "0";
        }

        // DEL button
        else if (value === "DEL") {
            string = string.slice(0, -1);
            inputBox.value = string || "0";
        }

        // ± button
        else if (b.target.id === "plusMinus") {
            string = String(-Number(string));
            inputBox.value = string;
        }

        // Normal numbers / operators
        else {
            if (inputBox.value === "0") string = "";
            string += value;
            inputBox.value = string;
        }
    });
});
