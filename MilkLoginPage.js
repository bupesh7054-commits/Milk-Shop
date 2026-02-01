const form = document.getElementById("loginForm");


const SERVER_USERNAME = "pgbn@gmail.com";
const SERVER_PASSWORD = "SVG";

form.addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if(username === SERVER_USERNAME && password === SERVER_PASSWORD){
        Swal.fire({
            icon: "success",
            title: "Login Successful",
            text: "Welcome to SVG Milks Dashboard",
            confirmButtonColor: "#4CAF50"
        }).then(() => {
            
            window.location.href = "dashboard.html";
        });
    } 
    else {
        Swal.fire({
            icon: "error",
            title: "Wrong Password",
            text: "Invalid username or password",
            confirmButtonColor: "#d33"
        });
    }
});
