import { CuentaBanco } from "./CuentaBanco.js";
export class banco {
    cuentas = [];
    agregarCuenta(cuentas) {
        this.cuentas.push(cuentas);
    }
    listasCuentas() {
        this.cuentas.forEach(cuentas => cuentas.mostrarInformacion());
    }
}
//# sourceMappingURL=Banco.js.map