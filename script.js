let monedas = 0;

function ganarMonedas() {
    monedas = monedas + 10;
    document.getElementById('contador-monedas').innerText = monedas;
}

function comprarEstetoscopio() {
    if (monedas >= 20) {
        monedas = monedas - 20;
        document.querySelector('.accesorio').style.display = 'block';
        document.getElementById('contador-monedas').innerText = monedas;
        alert("¡Compra exitosa! Has equipado el Estetoscopio.");
    } else {
        alert("No tienes suficientes DocCoins.");
    }
}