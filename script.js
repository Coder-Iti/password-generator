function generatePassword() {

    let length = document.getElementById("length").value;

    if (length === "" || length < 4) {
        document.getElementById("message").innerText =
            "Please enter a password length of at least 4.";
        document.getElementById("result").innerText = "";
        return;
    }

    let characters = "";

    if (document.getElementById("uppercase").checked) {
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (document.getElementById("lowercase").checked) {
        characters += "abcdefghijklmnopqrstuvwxyz";
    }

    if (document.getElementById("numbers").checked) {
        characters += "0123456789";
    }

    if (document.getElementById("special").checked) {
        characters += "!@#$%^&*()_-+=<>?/{}[]";
    }

    if (characters === "") {
        document.getElementById("message").innerText =
            "Please select at least one character type.";
        document.getElementById("result").innerText = "";
        return;
    }

    let password = "";

    for (let i = 0; i < length; i++) {

        let randomIndex = Math.floor(Math.random() * characters.length);

        password += characters[randomIndex];

    }

    document.getElementById("result").innerText = password;

    document.getElementById("message").innerText =
        "Password generated successfully.";

    document.querySelector(".show-btn").innerText = "Show Password";

    document.getElementById("result").style.webkitTextSecurity = "disc";
}

function copyPassword() {

    let password = document.getElementById("result").innerText;

    if (password === "") {

        document.getElementById("message").innerText =
            "Generate a password first.";

        return;
    }

    navigator.clipboard.writeText(password);

    document.getElementById("message").innerText =
        "Password copied successfully.";

    setTimeout(function () {

        document.getElementById("message").innerText = "";

    }, 2000);

}

function togglePassword() {

    let result = document.getElementById("result");

    let button = document.querySelector(".show-btn");

    if (result.innerText === "") {

        document.getElementById("message").innerText =
            "Generate a password first.";

        return;
    }

    if (result.style.webkitTextSecurity === "none") {

        result.style.webkitTextSecurity = "disc";

        button.innerText = "Show Password";

    } else {

        result.style.webkitTextSecurity = "none";

        button.innerText = "Hide Password";

    }

}

function clearAll() {

    document.getElementById("length").value = "";

    document.getElementById("result").innerText = "";

    document.getElementById("message").innerText = "";

    document.getElementById("uppercase").checked = true;

    document.getElementById("lowercase").checked = true;

    document.getElementById("numbers").checked = true;

    document.getElementById("special").checked = true;

    document.getElementById("result").style.webkitTextSecurity = "disc";

    document.querySelector(".show-btn").innerText = "Show Password";

}