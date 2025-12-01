import { expect, test, describe, beforeEach } from "@jest/globals";
import { Activo } from "../Activo.js";

let registros;
let activoPrueba;

beforeEach(() => {
  registros = new Map([
    ["2025-01-01", 1],
    ["2025-01-02", 2],
    ["2025-01-03", 3],
    ["2025-01-04", 4],
  ]);

  activoPrueba = new Activo(1, "BTC", "Crypto", registros, "icono.png");
});

describe("Pruebas de la clase Activo", () => {
  test("obtiene el precio más reciente", () => {
    expect(activoPrueba.getPrecioActual()).toBe(4);
  });

  test("obtiene el precio anterior", () => {
    expect(activoPrueba.getPrecioAnterior()).toBe(3);
  });

  test("getNombre retorna el nombre correcto", () => {
    expect(activoPrueba.getNombre()).toBe("BTC");
  });

  test("calcula la variación porcentual total", () => {
    expect(activoPrueba.getVariacion()).toBe(300);
  });

  test("calcula la capitalización basada en el precio actual", () => {
    expect(activoPrueba.getCapitalizacion()).toBe(4 * 1_000_000);
  });

  test("calcula la diferencia y variación respecto al precio anterior", () => {
    const r = activoPrueba.variacion();
    expect(r.dif).toBe(1);
    expect(r.porcentaje).toBeCloseTo((1 / 3) * 100);
  });

  test("retorna variación cero cuando no existe un precio previo", () => {
    const act = new Activo(2, "ETH", "Crypto", new Map([["2025-01-01", 10]]));
    expect(act.variacion()).toEqual({ dif: 0, porcentaje: 0 });
  });

  test("registra un nuevo precio bajo la fecha actual", () => {
    const hoy = new Date().toISOString().split("T")[0];
    activoPrueba.registrarPrecio(999);
    expect(activoPrueba.registros.get(hoy)).toBe(999);
  });

  test("calcula la variación a partir de un conjunto externo de precios", () => {
    const precios = new Map([
      ["2025-01-01", 10],
      ["2025-01-02", 20],
    ]);
    expect(activoPrueba.calcularVariacion(precios)).toBe("100.00");
  });

  test("formatea la capitalización basada en el precio dado", () => {
    const resultado = activoPrueba.calcularCapitalizacion(7);
    expect(resultado).toBe((7_000_000).toLocaleString());
  });
});
