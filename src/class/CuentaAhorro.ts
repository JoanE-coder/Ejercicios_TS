import { CuentaBanco } from "./CuentaBanco.js";
export class CuentaAhorro extends CuentaBanco{
    
    constructor(
        numeroCuenta: number,
        titular: string,
        saldo: number,
        public tasaInteres: number
    ){
        super (numeroCuenta, titular, saldo);
    }

    retirar(monto: number): void {
        if (monto <= this.saldo * 0.8){
            this.saldo -= monto;
            console.log("Retiro Realizado");
        } else {
            console.log("No puede retirar mas del 80%");
        }
    }
}