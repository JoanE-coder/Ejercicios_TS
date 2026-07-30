import { CuentaBanco } from "./CuentaBanco.js";
export class CuentaAhorro extends CuentaBanco {
    tasaInteres;
    constructor(numeroCuenta, titular, saldo, tasaInteres) {
        super(numeroCuenta, titular, saldo);
        this.tasaInteres = tasaInteres;
    }
    retirar(monto) {
        if (monto <= this.saldo * 0.8) {
            this.saldo -= monto;
            console.log("Retiro Realizado");
        }
        else {
            console.log("No puede retirar mas del 80%");
        }
    }
}
//# sourceMappingURL=CuentaAhorro.js.map