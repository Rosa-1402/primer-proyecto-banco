$(document).ready(function () {

    $("#guardar").click(function () {

        let nombre = $("#nombre").val().trim();
        let rut = $("#rut").val().trim();
        let banco = $("#banco").val().trim();
        let cuenta = $("#cuenta").val().trim();
        let correo = $("#correo").val().trim();

        if (nombre === "" || rut === "" || banco === "" || cuenta === "" || correo === "") {
            alert("Debe completar todos los campos.");
            return;
        }

        let contactos = JSON.parse(localStorage.getItem("contactos")) || [];

        contactos.push({
            nombre: nombre,
            rut: rut,
            banco: banco,
            cuenta: cuenta,
            correo: correo,
        });

        localStorage.setItem("contactos", JSON.stringify(contactos));

        alert("Contacto agregado correctamente.");

        window.location.href = "agenda.html";

    });

});