//import { Operacion } from "./Operacion.js";

export class Portfolio {
  #saldoTotal;
  #saldoInvertido;
  #saldoNoInvertido;
  #beneficio;
  #operaciones;

  constructor() {
    this.#saldoTotal = 10000;
    this.#saldoInvertido = 0;
    this.#saldoNoInvertido = 10000;
    this.#beneficio = 0;
    this.#operaciones = [];
  }

  getSaldoTotal() {
    return this.#saldoTotal;
  }

  getSaldoInvertido() {
    return this.#saldoInvertido;
  }

  getSaldoNoInvertido() {
    return this.#saldoNoInvertido;
  }

  getBeneficio() {
    return this.#beneficio;
  }

  getOperaciones() {
    return this.#operaciones;
  }

  agregarOperacion(operacion) {
    this.#operaciones.push(operacion);

    // monto invertido
    this.#saldoInvertido += operacion.montoOriginal;
    this.#saldoNoInvertido -= operacion.montoOriginal + operacion.comision;
    this.#saldoTotal = this.#saldoNoInvertido + this.#saldoInvertido;
  }

  actualizarSaldoNoInv(monto) {
    this.#saldoNoInvertido += parseInt(monto);
  }

  sumarSaldo(monto) {
    this.#saldoNoInvertido += monto;
    this.#saldoTotal = this.#saldoNoInvertido + this.#saldoInvertido;
  }

  añadirFondos(monto) {
    this.#saldoTotal += monto;
    this.#saldoNoInvertido += monto;
  }

  retirarFondos(monto) {
    if (monto > this.#saldoNoInvertido) {
      throw new Error("Fondos insuficientes para retirar");
    }

    this.#saldoTotal -= monto;
    this.#saldoNoInvertido -= monto;
  }

  cerrarOperacion(operacionId, precioCierre, motivoCierre = "") {
    const operacion = this.#operaciones.find((op) => op.id === operacionId);
    if (!operacion || operacion.cerrada) {
      throw new Error("Operación no encontrada o ya cerrada");
    }

    operacion.cerrar(precioCierre, new Date(), motivoCierre);

    const benefPerdida = operacion.calcularBenef(precioCierre);

    this.#saldoNoInvertido += operacion.montoOriginal + benefPerdida;
    this.#saldoInvertido -= operacion.montoOriginal;
    this.#saldoTotal =
      this.#saldoNoInvertido + this.#saldoInvertido + this.#beneficio;
  }

  actualizarBeneficio() {
    let totalBeneficio = 0;
    for (const operacion of this.#operaciones) {
      if (operacion.cerrada) continue; //para que las ignore
      totalBeneficio += operacion.calcularBenef(
        operacion.activo.getPrecioActual(),
      );
    }
    this.#beneficio = totalBeneficio;
  }

  recompute() {
    const abiertas = this.#operaciones.filter((op) => !op.cerrada);
    this.#saldoInvertido = abiertas.reduce(
      (acc, op) => acc + op.montoOriginal,
      0,
    );
    this.actualizarBeneficio();
    this.#saldoTotal =
      this.#saldoNoInvertido + this.#saldoInvertido + this.#beneficio;
  }
}
