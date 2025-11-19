
/*--------------------------------Inicio sesion------------------------------------- */
console.log("JS cargado");
document.getElementById("formularioinicio").addEventListener("submit", function(e) {
    e.preventDefault();  // evita el GET automático

    const email = document.getElementById("email").value;
    const passwordd = document.getElementById("password").value;

    fetch("http://127.0.0.1:8000/iniciar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            passwordd: passwordd
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Respuesta:", data);
    })
    .catch(err => console.log("Error:", err));
});

/*--------------------------------Registrarse-------------------------------- */


document.getElementById("regis").addEventListener("submit", function(e) {
    e.preventDefault();  // evita el GET automático

    const usuario = document.getElementById("usuario").value;
    const emaill = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("http://127.0.0.1:8000/registrar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            usuario: usuario,
            emaill: emaill,
            password: password
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Respuesta:", data);
    })
    .catch(err => console.log("Error:", err));
});
