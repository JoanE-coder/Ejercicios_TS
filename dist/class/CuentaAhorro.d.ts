import { CuentaBanco } from "./CuentaBanco.js";
export declare class CuentaAhorro extends CuentaBanco {
    tasaInteres: number;
    constructor(numeroCuenta: number, titular: string, saldo: number, tasaInteres: number);
    retirar(monto: number): void;
}
//# sourceMappingURL=CuentaAhorro.d.ts.map