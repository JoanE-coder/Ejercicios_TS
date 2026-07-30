import { CuentaBanco } from "./CuentaBanco.js";
export class banco {
    cuentas: CuentaBanco[] = [];
    agregarCuenta(cuentas: CuentaBanco): void {
        this.cuentas.push(cuentas);
    }
    listasCuentas(): void{
        this.cuentas.forEach(cuentas => cuentas.mostrarInformacion());
    }
    buscarCuenta(numeroCuenta: number):CuentaBanco | undefined {
        return this.cuentas.find(c => c.numeroCuenta === numeroCuenta);
    }
    depositar(numeroCuenta: number, monto: number): void {
        const cuenta = this.buscarCuenta(numeroCuenta);
        if (cuenta) {
            cuenta.depositar(monto);
        }
    }
    
}