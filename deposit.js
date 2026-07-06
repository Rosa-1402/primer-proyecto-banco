$(function () {

    function getCuentas() {
        return JSON.parse(localStorage.getItem("cuentas")) || [];
    }

    function save(cuentas) {
        localStorage.setItem("cuentas", JSON.stringify(cuentas));
    }


    let cuentas = getCuentas();

    const origen = document.getElementById("origen");
    const destino = document.getElementById("destino");


    function render() {

        cuentas = getCuentas();

        origen.innerHTML = "";
        destino.innerHTML = "";

        cuentas.forEach(c => {

            origen.innerHTML += `
                <option value="${c.id}">
                    ${c.nombre}
                </option>
            `;

            destino.innerHTML += `
                <option value="${c.id}">
                    ${c.nombre}
                </option>
            `;
        });

        actualizarVista();
    }


    function actualizarVista() {

        cuentas = getCuentas();

        if (cuentas.length >= 2) {

            $("#saldoDebito").text(
                "$ " + cuentas[0].saldo.toLocaleString("es-CL")
            );

            $("#saldoPremium").text(
                "$ " + cuentas[1].saldo.toLocaleString("es-CL")
            );
        }


        let total = cuentas.reduce(
            (a, c) => a + c.saldo,
            0
        );


        $("#saldoTotal").text(
            "$ " + total.toLocaleString("es-CL")
        );

    }


    render();



    $("#btnTransferir").click(function () {


        cuentas = getCuentas();


        let idOrigen = Number(origen.value);
        let idDestino = Number(destino.value);
        let monto = Number($("#monto").val());



        if (idOrigen === idDestino) {
            alert("Debe seleccionar cuentas diferentes");
            return;
        }


        if (monto <= 0 || isNaN(monto)) {
            alert("Monto inválido");
            return;
        }



        let origenCuenta = cuentas.find(
            c => c.id === idOrigen
        );


        let destinoCuenta = cuentas.find(
            c => c.id === idDestino
        );



        if (!origenCuenta || !destinoCuenta) {
            alert("Cuenta no encontrada");
            return;
        }



        if (origenCuenta.saldo < monto) {
            alert("Saldo insuficiente");
            return;
        }



        // Actualizar saldos

        origenCuenta.saldo -= monto;

        destinoCuenta.saldo += monto;



        save(cuentas);



        // Guardar movimiento en cartola

        let cartola = JSON.parse(
            localStorage.getItem("cartola")
        ) || [];



        cartola.push({

            fecha: new Date().toLocaleString("es-CL"),

            tipo: "Transferencia interna",

            origen: origenCuenta.nombre,

            destino: destinoCuenta.nombre,

            monto: monto

        });



        localStorage.setItem(
            "cartola",
            JSON.stringify(cartola)
        );



        actualizarVista();



        $("#mensaje")
            .text("Transferencia realizada ✔")
            .css("color", "#047857");


        $("#monto").val("");

    });

});
