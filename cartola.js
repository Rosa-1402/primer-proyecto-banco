$(function () {

    let cartola = JSON.parse(localStorage.getItem("cartola")) || [];

    if (cartola.length === 0) {

        $("#tablaCartola").append(`
            <tr>
                <td colspan="6" class="text-center">
                    No existen movimientos.
                </td>
            </tr>
        `);

        return;
    }

    cartola.forEach(m => {

        $("#tablaCartola").append(`
            <tr>
                <td>${m.fecha}</td>
                <td>${m.tipo}</td>
                <td>${m.destinatario}</td>
                <td>${m.banco}</td>
                <td>${m.cuenta}</td>
                <td>$${m.monto.toLocaleString()}</td>
            </tr>
        `);

    });

});