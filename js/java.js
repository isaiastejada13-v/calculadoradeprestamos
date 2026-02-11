function calcularPrestamo() {
    let monto = document.getElementById("monto").value;
    let interes = document.getElementById("interes").value;
    let meses = document.getElementById("meses").value;

    // Validación básica
    if (monto === "" || interes === "" || meses === "") {
        document.getElementById("resultado").innerText =
            "Por favor, complete todos los campos.";
        return;
    }

    monto = parseFloat(monto);
    interes = parseFloat(interes);
    meses = parseInt(meses);

    // Interés mensual
    let tasaMensual = (interes / 100) / 12;

    // Fórmula de cuota mensual
    let cuota = (monto * tasaMensual) /
                (1 - Math.pow(1 + tasaMensual, -meses));

    // Mostrar resultado
    document.getElementById("resultado").innerText =
        "Cuota mensual: RD$ " + cuota.toFixed(2);
}