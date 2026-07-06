$(function (){

    let contacto = JSON.parse(localStorage.getItem("contactoSeleccionado"));
      console.log(contacto); 

    if (!contacto) {
        alert("No existe contacto");
        window.location.href = "agenda.html";
        return;
    }

    $("#nombre").val(contacto.nombre);
    $("#rut").val(contacto.rut);
    $("#banco").val(contacto.banco);
    $("#cuentaDestino").val(contacto.cuenta);

    function getCuentas() {
        return JSON.parse(localStorage.getItem("cuentas"));
    }

    function save(cuentas) {
        localStorage.setItem("cuentas", JSON.stringify(cuentas));
    }

    $("#transferir").click(function () {

        let monto = Number($("#monto").val());
        let clave = $("#clave").val();
        let tipoCuenta = localStorage.getItem("tipoCuenta");

        if (monto <= 0) return alert("Monto inválido");
        if (clave !== "12345") return alert("Clave incorrecta");

        let cuentas = getCuentas();

        let cuenta = cuentas.find(c =>
            (tipoCuenta === "debito" && c.id === 1) ||
            (tipoCuenta === "premium" && c.id === 2)
        );

        if (cuenta.saldo < monto) return alert("Saldo insuficiente");

        cuenta.saldo -= monto;

        save(cuentas);
        let cartola = JSON.parse(localStorage.getItem("cartola")) || [];

         cartola.push({
         fecha: new Date().toLocaleString(),
         tipo: "Transferencia",
          destinatario: contacto.nombre,
          banco: contacto.banco,
          cuenta: contacto.cuenta,
          monto: monto
});

          localStorage.setItem("cartola", JSON.stringify(cartola));

        alert(`Transferencia ✔\n${contacto.nombre}\n$${monto}`);

        localStorage.removeItem("contactoSeleccionado");

        window.location.href = "menu.html";

    });

   
});


