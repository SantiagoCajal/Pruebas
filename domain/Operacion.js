// src/domain/Operacion.js

export class Operacion {
  #id;
  #activo;
  #tipo;
  #montoOriginal;
  #comision;
  #apalancamiento;
  #cantidad;
  #precioEntrada;
  #fechaEntrada;
  #valor;
  #valorEntradaReal;
  #cerrada;
  #precioCierre;
  #fechaCierre;
  #stopLoss;
  #takeProfit;
  #motivoCierre;

  constructor({
    id,
    activo,
    tipo,
    montoOriginal,
    comision,
    apalancamiento,
    cantidad,
    precioEntrada,
    fechaEntrada,
    valorEntradaReal,
    stopLoss,
    takeProfit,
  }) {
    this.#id = id;
    this.#activo = activo;
    this.#tipo = tipo;
    this.#montoOriginal = montoOriginal;
    this.#comision = comision;
    this.#apalancamiento = apalancamiento;
    this.#cantidad = cantidad;
    this.#precioEntrada = precioEntrada;
    this.#fechaEntrada = fechaEntrada || new Date();

    this.#valor = this.#cantidad * this.#precioEntrada;

    this.#valorEntradaReal =
      typeof valorEntradaReal === "number" && !Number.isNaN(valorEntradaReal)
        ? valorEntradaReal
        : this.#cantidad * this.#precioEntrada;
    this.#cerrada = false;
    this.#precioCierre = null;
    this.#fechaCierre = null;

    this.#stopLoss = typeof stopLoss === "number" ? stopLoss : null;
    this.#takeProfit = typeof takeProfit === "number" ? takeProfit : null;

    this.#motivoCierre = null;
  }

  // ------ GETTERS ------
  get id() {
    return this.#id;
  }
  get activo() {
    return this.#activo;
  }
  get tipo() {
    return this.#tipo;
  }
  get montoOriginal() {
    return this.#montoOriginal;
  }
  get comision() {
    return this.#comision;
  }
  get apalancamiento() {
    return this.#apalancamiento;
  }
  get cantidad() {
    return this.#cantidad;
  }
  get precioEntrada() {
    return this.#precioEntrada;
  }
  get fechaEntrada() {
    return this.#fechaEntrada;
  }
  get valor() {
    return this.#valor;
  }
  get valorEntradaReal() {
    return this.#valorEntradaReal;
  }
  get cerrada() {
    return this.#cerrada;
  }
  get precioCierre() {
    return this.#precioCierre;
  }
  get fechaCierre() {
    return this.#fechaCierre;
  }
  get stopLoss() {
    return this.#stopLoss;
  }
  get takeProfit() {
    return this.#takeProfit;
  }
  get motivoCierre() {
    return this.#motivoCierre;
  }

  calcularBenef(precioActual) {
    if (this.#tipo === "compra") {
      return (precioActual - this.#precioEntrada) * this.#cantidad;
    } else {
      return (this.#precioEntrada - precioActual) * this.#cantidad;
    }
  }

  calcularBenefPorc(precioActual) {
    const b = this.calcularBenef(precioActual);
    const base = this.#valorEntradaReal || this.#cantidad * this.#precioEntrada;
    if (!base || base === 0) return 0;
    return (b / base) * 100;
  }

  cerrar(precioCierre, fecha = new Date(), motivo = "") {
    //
    this.#cerrada = true;
    this.#precioCierre = precioCierre;
    this.#fechaCierre = fecha;
    this.#motivoCierre = motivo || null;
  }
}
