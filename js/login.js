function iniciarSesion() {

    let usuario = document.querySelector("input[type='text']").value;
    let contraseña = document.querySelector("input[type='password']").value;

    if(usuario == "admin" && contraseña == "1234"){

        window.location.href = "dashboard.html";

    }else{

        alert("Usuario o contraseña incorrectos");

    }

}