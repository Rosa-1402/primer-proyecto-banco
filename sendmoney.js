$(document).ready(function () {

    if (!localStorage.getItem("contactos")) {
        localStorage.setItem("contactos", JSON.stringify([]));
    }

    let contactoSeleccionado = null;


    function mostrarContactos(filtro = "") {

        let contactos = JSON.parse(localStorage.getItem("contactos")) || [];

        $("#resultado").html("");

        contactos.forEach((c, index) => {

            let texto = (c.nombre + " " + c.alias).toLowerCase();

            if (texto.includes(filtro.toLowerCase())) {

                $("#resultado").append(`
                    <div class="contacto" data-index="${index}" 
                         style="border:1px solid #ccc; padding:10px; margin:5px; cursor:pointer;">
                        <p><strong>${c.nombre}</strong></p>
                        <p>Alias: ${c.alias}</p>
                        <p>Cuenta: ${c.cuenta}</p>
                    </div>
                `);

            }

        });
    }

    mostrarContactos();



    $("#buscar").click(function () {

        let texto = $("#searchContact").val();

        mostrarContactos(texto);

    });



    $(document).on("click", ".contacto", function () {

        $(".contacto").css("background", "white");

        $(".contacto").removeClass("selected");
         $(this).addClass("selected");

        let index = $(this).data("index");

        let contactos = JSON.parse(localStorage.getItem("contactos"));

        contactoSeleccionado = contactos[index];

        
        if ($("#btnEnviar").length === 0) {

            $("#resultado").after(`
                <br>
                <button id="btnEnviar" class="boton-rosa">
                    Enviar dinero
                </button>
            `);
        }
    });



    $(document).on("click", "#btnEnviar", function () {

        if (!contactoSeleccionado) return;

        alert("✔ Dinero enviado a " + contactoSeleccionado.nombre);

        $("#resultado").after(`
            <p style="color:green; font-weight:bold;">
                ✔ Envío realizado a ${contactoSeleccionado.nombre}
            </p>
        `);

    });




    $("#irContactos").click(function () {

        mostrarContactos();

    });


    $("#menu").click(function () {
        window.location.href = "menu.html";
    });

});