import { expect, test, describe, beforeEach } from "@jest/globals";
import { Portfolio } from "../Portfolio.js";
import { Operacion } from "../Operacion.js";
import { Activo } from "../Activo.js";

describe("Portfolio", () => {
  let portfolio;
  let operacionPrueba = null;
  let activoPrueba = null;

  beforeEach(() => {
    activoPrueba = new Activo(
      1,
      "Activo Prueba",
      "acción",
      new Map([
        ["2025-01-01", 200],
        ["2025-01-02", 250],
        ["2025-11-24", 300],
      ]),
      "icono.png",
    );
    portfolio = new Portfolio();
    operacionPrueba = new Operacion({
      id: 1,
      activo: activoPrueba,
      tipo: "compra",
      montoOriginal: 1000,
      comision: 10,
      apalancamiento: 1,
      cantidad: 5,
      precioEntrada: 200,
      fechaEntrada: new Date(),
      valorEntradaReal: 990,
      stopLoss: 180,
      takeProfit: 250,
      motivoCierre: null,
    });
  });

  test("Crear un portfolio", () => {
    expect(portfolio.getSaldoTotal()).toBe(10000);
    expect(portfolio.getSaldoInvertido()).toBe(0);
    expect(portfolio.getSaldoNoInvertido()).toBe(10000);
    expect(portfolio.getBeneficio()).toBe(0);
    expect(portfolio.getOperaciones()).toEqual([]);
  });

  test("getSaldoTotal", () => {
    expect(portfolio.getSaldoTotal()).toBe(10000);
  });

  test("getSaldoInvertido", () => {
    expect(portfolio.getSaldoInvertido()).toBe(0);
  });

  test("getSaldoNoInvertido", () => {
    expect(portfolio.getSaldoNoInvertido()).toBe(10000);
  });

  test("getBeneficio", () => {
    expect(portfolio.getBeneficio()).toBe(0);
  });

  test("agregarOperacion", () => {
    portfolio.agregarOperacion(operacionPrueba);
    expect(portfolio.getOperaciones()).toContain(operacionPrueba);
    //operacion prueba vale 200*5(se suma al saldo invertido) + 10(comision, resta al no invertido) = 1010
    expect(portfolio.getSaldoInvertido()).toBe(1000);
    expect(portfolio.getSaldoNoInvertido()).toBe(8990);
    expect(portfolio.getSaldoTotal()).toBe(9990);
  });

  test("actualizarSaldoNoInv", () => {
    portfolio.actualizarSaldoNoInv(500);
    expect(portfolio.getSaldoNoInvertido()).toBe(10500);
  });

  test("sumarSaldo", () => {
    portfolio.sumarSaldo(300);
    expect(portfolio.getSaldoNoInvertido()).toBe(10300);
    expect(portfolio.getSaldoTotal()).toBe(10300);
  });

  test("añadirFondos", () => {
    portfolio.añadirFondos(2000);
    expect(portfolio.getSaldoTotal()).toBe(12000);
    expect(portfolio.getSaldoNoInvertido()).toBe(12000);
  });

  test("retirarFondos", () => {
    portfolio.retirarFondos(1500);
    expect(portfolio.getSaldoTotal()).toBe(8500);
    expect(portfolio.getSaldoNoInvertido()).toBe(8500);
  });

  test("retirarFondos más de lo disponible", () => {
    expect(() => {
      portfolio.retirarFondos(15009890);
    }).toThrow("Fondos insuficientes para retirar");
  });

  test("cerrar operacion y actualizar beneficio", () => {
    portfolio.agregarOperacion(operacionPrueba);
    // Simular cierre de operacion con beneficio de 500 (100*5)
    portfolio.cerrarOperacion(1, 300, "take profit");
    portfolio.getSaldoNoInvertido();
    expect(portfolio.getSaldoNoInvertido()).toBe(10490); // 10000 + 500 beneficio - 10 comision
  });

  test("cerrar operacion no encontrada", () => {
    expect(() => {
      portfolio.cerrarOperacion(999, 300);
    }).toThrow("Operación no encontrada o ya cerrada");
  });

  test("actualizar beneficio)", () => {
    portfolio.agregarOperacion(operacionPrueba); //tiene beneficio de 100*5
    portfolio.actualizarBeneficio();
    expect(portfolio.getBeneficio()).toBe(500);
  });

  test("recompute", () => {
    portfolio.agregarOperacion(operacionPrueba);
    portfolio.cerrarOperacion(1, 300, "take profit");
    portfolio.recompute();
    expect(portfolio.getBeneficio()).toBe(0);
  });

  test("recompute suma correctamente los montoOriginal de las operaciones abiertas", () => {
    const op1 = new Operacion({
      id: 2,
      activo: activoPrueba,
      tipo: "compra",
      montoOriginal: 400,
      comision: 5,
      apalancamiento: 1,
      cantidad: 2,
      precioEntrada: 200,
      fechaEntrada: new Date(),
      valorEntradaReal: 395,
      stopLoss: null,
      takeProfit: null,
    });

    const op2 = new Operacion({
      id: 3,
      activo: activoPrueba,
      tipo: "compra",
      montoOriginal: 600,
      comision: 5,
      apalancamiento: 1,
      cantidad: 3,
      precioEntrada: 200,
      fechaEntrada: new Date(),
      valorEntradaReal: 595,
      stopLoss: null,
      takeProfit: null,
    });

    portfolio.agregarOperacion(op1);
    portfolio.agregarOperacion(op2);

    portfolio.recompute();

    // 400 + 600 = 1000
    expect(portfolio.getSaldoInvertido()).toBe(1000);
  });

  test("cerrarOperacion ya cerrada", () => {
    portfolio.agregarOperacion(operacionPrueba);
    portfolio.cerrarOperacion(1, 300, "take profit");

    expect(() => {
      portfolio.cerrarOperacion(1, 320, "stop loss");
    }).toThrow("Operación no encontrada o ya cerrada");
  });
});
