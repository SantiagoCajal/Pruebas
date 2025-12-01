import { expect, test, describe, beforeEach } from "@jest/globals";
import { Operacion } from "../Operacion.js";
import { Activo } from "../Activo.js";

let activoPrueba = null;
let operacionPrueba = null;
let operacionPruebaVenta = null;
let operacionCantidadCero = null;

describe("Pruebas para la clase Operacion", () => {
  beforeEach(() => {
    operacionPrueba = new Operacion({
      id: 1,
      activo: activoPrueba,
      tipo: "compra",
      montoOriginal: 1000,
      comision: 10.0,
      apalancamiento: 2,
      cantidad: 5,
      precioEntrada: 200,
      fechaEntrada: new Date("2024-01-01"),
      valorEntradaReal: 990,
      stopLoss: 180,
      takeProfit: 250,
    });
    operacionPruebaVenta = new Operacion({
      id: 2,
      activo: activoPrueba,
      tipo: "venta",
      montoOriginal: 1000,
      comision: 10,
      apalancamiento: 2,
      cantidad: 5,
      precioEntrada: 200,
      fechaEntrada: new Date("2024-01-01"),
      valorEntradaReal: 990,
      stopLoss: 220,
      takeProfit: 150,
    });
    operacionCantidadCero = new Operacion({
      id: 3,
      activo: activoPrueba,
      tipo: "compra",
      montoOriginal: 0,
      comision: 0,
      apalancamiento: 1,
      cantidad: 0,
      precioEntrada: 200,
      fechaEntrada: new Date("2024-01-01"),
    });
    activoPrueba = new Activo({
      id: 1,
      nombre: "AAPL",
      tipo: "accion",
      registros: new Map([
        ["2024-01-01", 200],
        ["2024-01-02", 220],
        ["2024-01-03", 210],
      ]),
      icono: "manzana.png",
    });
  });

  test("Crear una operacion correctamente", () => {
    expect(operacionPrueba).toBeInstanceOf(Operacion);
  });

  //     this.#fechaEntrada = fechaEntrada || new Date(); esto me falta por testear como hago?
  test("fechaEntrada por defecto funciona correctamente", () => {
    const operacionFechaDefecto = new Operacion({
      id: 4,
      activo: "GOOGL",
      tipo: "compra",
      montoOriginal: 1500,
      comision: 15,
      apalancamiento: 3,
      cantidad: 10,
      precioEntrada: 150,
    });
    const hoy = new Date();
    const fechaEntrada = operacionFechaDefecto.fechaEntrada;

    expect(fechaEntrada.getFullYear()).toBe(hoy.getFullYear());
    expect(fechaEntrada.getMonth()).toBe(hoy.getMonth());
    expect(fechaEntrada.getDate()).toBe(hoy.getDate());
  });

  test("get id fucniona correctamente", () => {
    expect(operacionPrueba.id).toBe(1);
  });

  test("get activo funciona correctamente", () => {
    expect(operacionPrueba.activo).toBeInstanceOf(Activo);
  });

  test("get tipo funciona correctamente", () => {
    expect(operacionPrueba.tipo).toBe("compra");
  });

  test("get montoOriginal funciona correctamente", () => {
    expect(operacionPrueba.montoOriginal).toBe(1000);
  });

  test("get comision funciona correctamente", () => {
    expect(operacionPrueba.comision).toBe(10);
  });

  test("get apalancamiento funciona correctamente", () => {
    expect(operacionPrueba.apalancamiento).toBe(2);
  });

  test("get cantidad funciona correctamente", () => {
    expect(operacionPrueba.cantidad).toBe(5);
  });

  test("get precioEntrada funciona correctamente", () => {
    expect(operacionPrueba.precioEntrada).toBe(200);
  });

  test("get fechaEntrada funciona correctamente", () => {
    expect(operacionPrueba.fechaEntrada).toEqual(new Date("2024-01-01"));
  });

  test("get valor funciona correctamente", () => {
    expect(operacionPrueba.valor).toBe(1000);
  });

  test("get valorEntradaReal funciona correctamente", () => {
    expect(operacionPrueba.valorEntradaReal).toBe(990);
  });

  test("get cerrada funciona correctamente", () => {
    expect(operacionPrueba.cerrada).toBe(false);
  });

  test("get precioCierre funciona correctamente", () => {
    expect(operacionPrueba.precioCierre).toBeNull();
  });

  test("get fechaCierre funciona correctamente", () => {
    expect(operacionPrueba.fechaCierre).toBeNull();
  });

  test("get stopLoss funciona correctamente", () => {
    expect(operacionPrueba.stopLoss).toBe(180);
  });

  test("get takeProfit funciona correctamente", () => {
    expect(operacionPrueba.takeProfit).toBe(250);
  });

  test("get motivoCierre funciona correctamente", () => {
    expect(operacionPrueba.motivoCierre).toBeNull();
  });

  test("calcularBenef funciona correctamente para operacion de compra", () => {
    const beneficio = operacionPrueba.calcularBenef(220);
    //return (precioActual - this.#precioEntrada) * this.#cantidad;
    //(220 - 200)*5 = 100
    expect(beneficio).toBe(100);
  });

  test("calcularBenef funciona correctamente para operacion de venta", () => {
    const beneficio = operacionPruebaVenta.calcularBenef(180);
    //(200 - 180)*5 = 100
    expect(beneficio).toBeCloseTo(100);
  });

  test("calcularBenefPorc funciona correctamente para operacion de compra", () => {
    const beneficioPorc = operacionPrueba.calcularBenefPorc(220);
    //((precioActual - this.#precioEntrada) / this.#precioEntrada) * 100;
    //((220 - 200) / 200)*100 = 10%
    expect(beneficioPorc).toBeGreaterThanOrEqual(9.8);
    expect(beneficioPorc).toBeLessThanOrEqual(10.2);
  });

  test("calcularBenefPorc funciona correctamente para operacion de venta", () => {
    const beneficioPorc = operacionPruebaVenta.calcularBenefPorc(180);
    //((this.#precioEntrada - precioActual) / this.#precioEntrada) * 100;
    //((200 - 180) / 200)*100 = 10%
    //hay algo que se pueda poner en vez de toBeCloseTo que acepte un margen más grande de error?
    expect(beneficioPorc).toBeGreaterThanOrEqual(9.8);
    expect(beneficioPorc).toBeLessThanOrEqual(10.2);
  });

  test("cerrar operacion funciona correctamente", () => {
    operacionPrueba.cerrar(220, new Date("2024-01-02"), "takeProfit");
    expect(operacionPrueba.cerrada).toBe(true);
    expect(operacionPrueba.precioCierre).toBe(220);
    expect(operacionPrueba.motivoCierre).toBe("takeProfit");
    expect(operacionPrueba.fechaCierre).toBeInstanceOf(Date);
    expect(operacionPrueba.fechaCierre).toEqual(new Date("2024-01-02"));
  });

  test("cerrar operacion sin fecha ni motivo funciona correctamente", () => {
    operacionPrueba.cerrar(220);
    expect(operacionPrueba.cerrada).toBe(true);
    expect(operacionPrueba.precioCierre).toBe(220);
    expect(operacionPrueba.motivoCierre).toBe(null);
    expect(operacionPrueba.fechaCierre).toBeInstanceOf(Date);
  });

  test("calcularBenefPorc cantidad cero funciona correctamente", () => {
    const beneficioPorc = operacionCantidadCero.calcularBenefPorc(220);
    expect(beneficioPorc).toBe(0);
  });
});
