export class CuentaBanco {
    numeroCuenta;
    titular;
    saldo;
    activa;
    static totalCuentas = 0;
    constructor(numeroCuenta, titular, saldo, activa = true) {
        this.numeroCuenta = numeroCuenta;
        this.titular = titular;
        this.saldo = saldo;
        this.activa = activa;
        CuentaBanco.totalCuentas++;
    }
    depositar(monto) {
        if (monto > 0) {
            this.saldo += monto;
            console.log("Deposito Realizado");
        }
        else {
            console.log("Monto invalido");
        }
    }
    retirar(monto) {
        if (monto <= this.saldo) {
            this.saldo -= monto;
            console.log("Retiro Realizado");
        }
        else {
            console.log("Saldo Insuficiente.");
        }
    }
    mostrarInformacion() {
        console.log(this.numeroCuenta, this.titular, this.saldo);
    }
}
//# sourceMappingURL=CuentaBanco.js.map