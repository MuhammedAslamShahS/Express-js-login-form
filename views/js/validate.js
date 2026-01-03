const form = document.querySelector("form");

const email = document.querySelector("input[type=email]");
const password = document.querySelector("input[type=password]");

form.addEventListener("submit", onSubmitFunction);

function onSubmitFunction(event) {
    if (email.value === "" || password.value === "") {
        event.preventDefault();

        alert("Please enter email and password");
        return false;
    }
}
