$(document).ready(function () {

    if (!localStorage.getItem("cuentas")) {

        const cuentas = [
            { id: 1, nombre: "Débito", saldo: 200000 },
            { id: 2, nombre: "Premium", saldo: 500000 }
        ];

        localStorage.setItem("cuentas", JSON.stringify(cuentas));
    }

    function obtenerCuentas() {
        return JSON.parse(localStorage.getItem("cuentas"));
    } 
    
    if (!localStorage.getItem("cartola")) {
    localStorage.setItem("cartola", JSON.stringify([]));
     }

    function mostrarSaldo() {

        const cuentas = obtenerCuentas();
        const tipo = $("#tipoCuenta").val();

        const cuenta = cuentas.find(c =>
            (tipo === "debito" && c.id === 1) ||
            (tipo === "premium" && c.id === 2)
        );

        $("#saldo").text("$ " + cuenta.saldo.toLocaleString("es-CL"));
    }

    mostrarSaldo();

    $("#tipoCuenta").change(function () {
        mostrarSaldo();
    });

    function cambiarPagina(pagina, mensaje) {

        $("#tituloLoader").text("Espere un momento");
        $("#textoLoader").text(mensaje);
        $("#loader").fadeIn(300);

        setTimeout(function () {
            window.location.href = pagina;
        }, 1200);

    }

    $("#enviar").click(function () {
        localStorage.setItem("tipoCuenta", $("#tipoCuenta").val());
        cambiarPagina("sendmoney.html", "Redirigiendo...");
    });

    $("#deposito").click(function () {
        cambiarPagina("deposit.html", "Redirigiendo...");
    });

    $("#cartola").click(function () {
        cambiarPagina("transaction.html", "Redirigiendo...");
    });

   
});