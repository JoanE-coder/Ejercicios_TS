export class CuentaBanco {

    static totalCuentas = 0;

    constructor (

        public numeroCuenta: number,
        public titular: string,
        public saldo: number,
        public activa: boolean = true
    ) {
        CuentaBanco.totalCuentas++;
    }
    depositar(monto: number): void{
        if (monto > 0) {
            this.saldo += monto;
            console.log("Deposito Realizado");
        } else {
            console.log("Monto invalido");
        }
    }

    retirar (monto: number ): void {
        if (monto <= this.saldo) {
            this.saldo -=monto;
            console.log("Retiro Realizado");
        } else {
            console.log("Saldo Insuficiente.");
        }
    }

    mostrarInformacion(): void {
        console.log(this.numeroCuenta, this.titular, this.saldo);
    }
}