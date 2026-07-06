const correoCorrecto="alexander@gmail.com";
const claveCorrecta = "12345";

 document.getElementById("loginform").addEventListener("submit", function(event){
    event.preventDefault();

    let correo = document.getElementById("correo").value;
    let clave = document.getElementById("clave").value;

  console.log(correo === correoCorrecto ) ;
  console.log(clave === claveCorrecta) ;

  if (correo === correoCorrecto && clave === claveCorrecta) {

        window.location.href="menu.html";

  } else {
    document.getElementById("mensaje").textContent="OH! Correo o Contraseña incorrecta";
  }


});
