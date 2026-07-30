export declare class CuentaBanco {
    numeroCuenta: number;
    titular: string;
    saldo: number;
    activa: boolean;
    static totalCuentas: number;
    constructor(numeroCuenta: number, titular: string, saldo: number, activa?: boolean);
    depositar(monto: number): void;
    retirar(monto: number): void;
    mostrarInformacion(): void;
}
//# sourceMappingURL=CuentaBanco.d.ts.map