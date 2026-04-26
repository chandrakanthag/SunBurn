
document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let place = document.getElementById("place").value.trim();
    let err = document.getElementById("err");

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let phonePattern = /^[0-9]{10}$/;

    err.textContent = "";
        document.getElementById("err").style.color = "red";
    document.getElementById("err").style.visibility = "visible";
    if (name === "") {       
        err.textContent = "Please enter your name";
        return;
    }

    if (!email.match(emailPattern)) {   
        err.textContent = "Please enter a valid email address";
        return;
    }

    if (!phone.match(phonePattern)) { 
        err.textContent = "Phone number must be 10 digits";
        return;
    }

    if (place === "") {
        err.textContent = "Please enter your place";
        return;
    }

    document.getElementById("err").style.color = "green";
    err.textContent = "Registration Successful!";
    document.getElementById("registerForm").reset();

});