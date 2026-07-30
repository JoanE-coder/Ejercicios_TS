import { CuentaBanco } from "./CuentaBanco.js";
export class CuentaCorriente extends CuentaBanco {
    LimiteSobregiro;
    constructor(numeroCuenta, titular, saldo, LimiteSobregiro) {
        super(numeroCuenta, titular, saldo);
        this.LimiteSobregiro = LimiteSobregiro;
    }
    retirar(monto) {
        if (monto <= this.saldo + this.LimiteSobregiro) {
            this.saldo -= monto;
            console.log("retiro Realizado");
        }
        else {
            console.log("Supera el limite del sobregiro");
        }
    }
}
//# sourceMappingURL=CuentaCorriente.js.map