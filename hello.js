function sayHello() {
    const name = document.getElementById("nameInput").value.trim();
    const message = document.getElementById("message");

    if (name==="") {
        message.textContent = "please type your name.";
        message.classList.remove("done");
    }  else {
        message.textContent = "Hello, " + name + "!";
        message.classList.add("done");
    }
}