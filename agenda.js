$(document).ready(function () {

    console.log("Agenda cargada");

    let contactosRaw = localStorage.getItem("contactos");
    let contactos = [];

    try {
        contactos = JSON.parse(contactosRaw) || [];
    } catch (e) {
        console.log("Error al leer contactos:", e);
        contactos = [];
    }

    function mostrarAgenda(filtro = "") {

        $("#listaContactos").empty();

        let filtrados = contactos.filter(c =>
            (c.nombre || "").toLowerCase().includes(filtro.toLowerCase())
        );

        if (filtrados.length === 0) {
            $("#listaContactos").html("<p>No hay contactos disponibles.</p>");
            return;
        }

        filtrados.forEach((c, i) => {

            $("#listaContactos").append(`
                <div class="contacto">
                    <p><strong>Nombre:</strong> ${c.nombre}</p>
                    <p><strong>Rut:</strong> ${c.rut || "Sin rut"}</p>
                    <p><strong>Banco:</strong> ${c.banco || "No registrado"}</p>
                    <p><strong>Cuenta:</strong> ${c.cuenta || "No registrada"}</p>

                    <button class="transferir" data-index="${i}">
                        Transferir
                    </button>
                </div>
            `);

        });

    }

    mostrarAgenda();

    $("#buscarContacto").on("input", function () {
        mostrarAgenda($(this).val());
    });

    $("body").on("click", ".transferir", function () {

        let i = $(this).data("index");
        let c = contactos[i];

        if (!c) {
            alert("Contacto no encontrado");
            return;
        }

        localStorage.setItem("contactoSeleccionado", JSON.stringify(c));

        window.location.href = "deposit2.html";

    });

    $("#cancelar").click(function () {
        window.location.href = "menu.html";
    });

});