export class Activo {
  constructor(idActivo, nombre, tipo, registros, icono = "") {
    this.idActivo = idActivo;
    this.nombre = nombre;
    this.tipo = tipo;
    this.registros = registros; // map fecha precio
    this.icono = icono;
  }

  getPrecioActual() {
    const precios = Array.from(this.registros.values());
    return precios.at(-1);
  }

  getNombre() {
    return this.nombre;
  }

  getPrecioAnterior() {
    const precios = Array.from(this.registros.values());
    return precios.length > 1 ? precios.at(-2) : null;
  }

  getVariacion() {
    const valores = Array.from(this.registros.values());
    const primero = valores[0];
    const ultimo = valores[valores.length - 1];
    return ((ultimo - primero) / primero) * 100;
  }

  getCapitalizacion() {
    return this.getPrecioActual() * 1_000_000;
  }

  variacion() {
    const anterior = this.getPrecioAnterior();
    const actual = this.getPrecioActual();
    if (anterior === null) return { dif: 0, porcentaje: 0 };
    const dif = actual - anterior;
    const porcentaje = (dif / anterior) * 100;
    return { dif, porcentaje };
  }

  registrarPrecio(precio) {
    const ahora = new Date();
    const fecha = ahora.toISOString().split("T")[0];
    this.registros.set(fecha, precio);
  }

  calcularVariacion(precios) {
    const valores = Array.from(precios.values());
    const primero = valores[0];
    const ultimo = valores[valores.length - 1];
    const variacion = ((ultimo - primero) / primero) * 100;
    return variacion.toFixed(2);
  }

  calcularCapitalizacion(precio) {
    return (precio * 1000000).toLocaleString(); // asumimos 1 millón de unidades en todos los activos, supuesto simplificador
  }
}
