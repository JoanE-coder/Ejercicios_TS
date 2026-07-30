import { CuentaBanco } from "./CuentaBanco.js";
export declare class CuentaCorriente extends CuentaBanco {
    LimiteSobregiro: number;
    constructor(numeroCuenta: number, titular: string, saldo: number, LimiteSobregiro: number);
    retirar(monto: number): void;
}
//# sourceMappingURL=CuentaCorriente.d.ts.map