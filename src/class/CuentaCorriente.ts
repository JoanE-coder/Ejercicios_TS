import { CuentaBanco } from "./CuentaBanco.js";
export class CuentaCorriente extends CuentaBanco{
    
    constructor(
        numeroCuenta: number,
        titular: string,
        saldo: number,
        public LimiteSobregiro: number
    ){
        super(numeroCuenta, titular, saldo);
    }
    
    retirar(monto: number): void {
        if (monto <= this.saldo + this.LimiteSobregiro){
            this.saldo -= monto;
            console.log("retiro Realizado")
        } else {
            console.log("Supera el limite del sobregiro");
        }
    }
}