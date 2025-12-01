import { activos } from "../domain/data.js";
import { actualizarPreciosRandom } from "../domain/data.js";
import { Portfolio } from "../domain/Portfolio.js";
import { Operacion } from "../domain/Operacion.js";

let portfolioReal = null;
let filtroActivo = "todo";
let activoPopupActual = null;

document.addEventListener("DOMContentLoaded", () => {
  // === Toggle Sidebar en mobile ===
  function actualizarSidebar() {
    let toggleSidebar = document.getElementById("toggleSidebar");
    if (toggleSidebar) {
      toggleSidebar.addEventListener("click", () => {
        document.querySelector(".sidebar").classList.toggle("active");
      });
    }
  }
  actualizarSidebar();

  iniciarPortfolio();
  renderPortfolioTable();
  renderHistorialTable();

  // === Mostrar secciones del sidebar ===
  const links = document.querySelectorAll(".sidebar .nav-link");
  const sections = document.querySelectorAll(".section");
  const title = document.getElementById("section-title");

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      links.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      const targetId = link.getAttribute("data-target");
      sections.forEach((s) => s.classList.remove("active"));
      document.getElementById(targetId).classList.add("active");

      if (title) title.textContent = link.textContent;
      document.querySelector(".sidebar").classList.remove("active");
    });
  });

  // === Mostrar activos en la tabla “Descubrir” ===
  const tablaTodoBody = document.querySelector("#tablaTodo tbody");

  function mostrarActivos(lista = activos) {
    if (!tablaTodoBody) return;
    tablaTodoBody.innerHTML = "";

    lista.forEach((activo) => {
      const precios = activo.registros;
      const precioActual = activo.getPrecioActual();
      const variacion = activo.calcularVariacion(precios);
      const colorVar = variacion >= 0 ? "text-success" : "text-danger";
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${activo.nombre} (${activo.idActivo})</td>
        <td>$${precioActual.toLocaleString()}</td>
        <td>${activo.getCapitalizacion().toFixed(0)} USD</td>
        <td class="${colorVar}">${variacion}%</td>
        <td>📈</td>
        <td><button class="btnInvertir" data-id="${activo.idActivo}">Invertir</button></td>
      `;
      tablaTodoBody.appendChild(fila);
    });
  }

  // === Detectar clic en botones "Invertir" generados dinámicamente ===
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btnInvertir")) {
      const id = e.target.dataset.id;
      const activo = activos.find((a) => a.idActivo === id);
      if (activo) mostrarPopupInvertir(activo);
    }
  });

  // === Filtrar activos por tipo ===
  function mostrarActivosPorTipo(tipo) {
    if (!tablaTodoBody) return;
    const tipoLower = tipo.toLowerCase();

    const filtrados =
      tipoLower === "todo"
        ? activos
        : activos.filter((a) => a.tipo.toLowerCase() === tipoLower);

    mostrarActivos(filtrados);
  }

  // === Asignar eventos a los filtros de Descubrir ===
  const filtros = document.querySelectorAll("#navDescubrir .nav-link");
  filtros.forEach((f) => {
    f.addEventListener("click", (e) => {
      e.preventDefault();
      filtros.forEach((x) => x.classList.remove("active"));
      f.classList.add("active");

      const tipo = f.textContent.trim().toLowerCase();
      filtroActivo = tipo;

      mostrarActivosPorTipo(tipo);
    });
  });

  // === Mostrar todos al cargar ===
  mostrarActivos();
  mostrarActivosEnTendencia();

  setInterval(() => {
    actualizarPreciosRandom(activos);

    // vuelve a renderizar
    if (filtroActivo === "todo") {
      mostrarActivos();
    } else {
      mostrarActivosPorTipo(filtroActivo);
    }
    mostrarActivosEnTendencia();
    actualizarPrecioPopup();
    chequearStopsYTargets();
    actualizarSaldoPortfolio();
    renderPortfolioTable();
  }, 5000); // cada 5 segundos
});

function mostrarActivosEnTendencia() {
  const contenedorTendencia = document.querySelector("#tendencia-activos");
  if (!contenedorTendencia) return;

  // Calcular variaciones
  const activosConVariacion = activos.map((a) => {
    const valores = Array.from(a.registros.values());
    const primero = valores[0];
    const ultimo = valores[valores.length - 1];
    const variacion = ((ultimo - primero) / primero) * 100;
    return { ...a, variacion };
  });

  // Ordenar de mayor a menor
  const ordenados = activosConVariacion.sort(
    (a, b) => b.variacion - a.variacion,
  );

  // Tomar los 2 primeros
  const top2 = ordenados.slice(0, 2);

  // Limpiar contenedor
  contenedorTendencia.innerHTML = "";

  // Renderizar los 2 activos top
  top2.forEach((activo) => {
    const color = activo.variacion >= 0 ? "text-success" : "text-danger";
    const emoji = activo.variacion >= 0 ? "📈" : "📉";
    const precioActual = Array.from(activo.registros.values()).at(-1);

    const card = document.createElement("div");
    card.classList.add("card", "m-1", "p-1", "shadow-sm");
    card.style.width = "200px";
    card.innerHTML = `
      <h4>${activo.nombre} (${activo.idActivo})</h4>
      <p>Precio actual: <strong>$${precioActual.toLocaleString()}</strong></p>
      <p class="${color}">Variación: ${activo.variacion.toFixed(2)}% ${emoji}</p>
    `;
    contenedorTendencia.appendChild(card);
  });
}

// === popup ===
const popup = document.getElementById("popupOperacion");
const cerrarPopup = document.getElementById("cerrarPopup");

const popupIcono = document.getElementById("popupIcono");
const popupAbreviacion = document.getElementById("popupAbreviacion");
const popupNombre = document.getElementById("popupNombre");
const popupPrecioActual = document.getElementById("popupPrecioActual");
const popupCostoApertura = document.getElementById("popupCostoApertura");
const popupImporte = document.getElementById("popupImporte");
const popupSL = document.getElementById("popupSL");
const popupTP = document.getElementById("popupTP");
const popupCantActivo = document.getElementById("popupCantActivo");
const popupSaldo = document.getElementById("popupSaldo");

function formatCurrency(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value)))
    return "—";
  return `$${Number(value).toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// ----------------- mini funciones del popup-----------------

function parsePrecio(texto) {
  return Number(
    texto
      .replace(/[^0-9,.-]+/g, "") // dejo solo números, puntos y comas
      .replace(/\./g, "") // eliminamos separadores de miles
      .replace(",", "."), // convertimos decimal europeo -> americano
  );
}

function mostrarPopupInvertir(activo) {
  activoPopupActual = activo;
  const precio = activo.getPrecioActual();

  popupIcono.src = activo.icono || "";
  popupIcono.alt = activo.nombre || "Icono del activo";
  popupAbreviacion.textContent = activo.idActivo;
  popupNombre.textContent = activo.nombre;
  popupPrecioActual.textContent = formatCurrency(precio);
  popupCostoApertura.textContent = "-";
  popupCantActivo.textContent = "-";
  popupSaldo.textContent = formatCurrency(portfolioReal.getSaldoNoInvertido());

  abrirPopup();

  const btnCompra = document.querySelector(".btn-compra");
  const btnCorto = document.querySelector(".btn-corto");
  if (btnCompra) btnCompra.onclick = () => realizarCompra("compra");
  if (btnCorto) btnCorto.onclick = () => realizarCompra("corto");
}

function actualizarPrecioPopup() {
  if (!popup.classList.contains("popup-hidden") && activoPopupActual) {
    //actualizo precio
    const nuevoPrecio = activoPopupActual.getPrecioActual();
    popupPrecioActual.textContent = formatCurrency(nuevoPrecio);

    //actualizo cant
    const importeIngresado = parseFloat(popupImporte.value) || 0;

    if (importeIngresado > 0) {
      const cantidad = importeIngresado / nuevoPrecio;
      popupCantActivo.textContent = cantidad.toFixed(6);
    }
  }
}

function abrirPopup() {
  popup.classList.remove("popup-hidden");
}

cerrarPopup.addEventListener("click", () => {
  limpiarPopupCompra();
  popup.classList.add("popup-hidden");
});

// -------------------------------------------------

const apButtons = document.querySelectorAll(".ap-btn");

apButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // quitamos la clase 'selected' de todos
    apButtons.forEach((b) => b.classList.remove("selected"));
    // agregamos 'selected' al que clickeamos
    btn.classList.add("selected");
  });
});

popupImporte.addEventListener("input", () => {
  const importe = parseFloat(popupImporte.value) || 0;
  const costo = importe * 0.003;
  //formateamos como moneda
  popupCostoApertura.textContent = `$${costo.toFixed(2)}`;
  const precioActual = activoPopupActual.getPrecioActual();
  const cantActivo = importe / precioActual;
  popupCantActivo.textContent = cantActivo.toFixed(6);
  const saldoRestante = portfolioReal.getSaldoNoInvertido() - importe - costo;
  popupSaldo.textContent = `$${saldoRestante.toFixed(2)}`;
});

function actualizarElementoTexto(elemento, valor) {
  if (elemento) {
    elemento.textContent = `$${valor.toLocaleString()}`;
  }
}

function actualizarElementoConColor(elemento, valor) {
  if (!elemento) return;

  elemento.textContent = `$${valor.toLocaleString()}`;
  elemento.classList.remove("text-success", "text-danger");

  if (valor >= 0) {
    elemento.classList.add("text-success");
  } else {
    elemento.classList.add("text-danger");
  }
}

function iniciarPortfolio() {
  if (!portfolioReal) {
    portfolioReal = new Portfolio();
  }
  actualizarSaldoPortfolio();
}

// busqueda activos
const busquedaInput = document.getElementById("busquedaTodo");

busquedaInput.addEventListener("input", () => {
  const termino = busquedaInput.value.toLowerCase();
  const tablaTodoBody = document.querySelector("#tablaTodo tbody");
  if (!tablaTodoBody) return;

  const filas = tablaTodoBody.getElementsByTagName("tr");
  for (let i = 0; i < filas.length; i++) {
    const celda = filas[i].getElementsByTagName("td")[0];
    const textoCelda = celda.textContent || celda.innerText;
    if (textoCelda.toLowerCase().indexOf(termino) > -1) {
      filas[i].style.display = "";
    } else {
      filas[i].style.display = "none";
    }
  }
});

const inputCampo1 = document.querySelector("#busquedaTodo");

inputCampo1.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault(); // Evita el salto de línea o el envío del formulario
  }
});

function obtenerApalancamientoSeleccionado() {
  const sel = document.querySelector(".ap-btn.selected");
  return sel ? parseInt(sel.dataset.x, 10) : 1;
}

function realizarCompra(tipoOperacion = "compra") {
  const activoSeleccionado = obtenerActivoDesdePopup();
  if (!activoSeleccionado) return mostrarError("Error: activo no encontrado");

  const datos = obtenerDatosCompra();
  if (!datos) return; // ya se mostró el error correspondiente

  if (!validarSaldo(datos.totalAFacturar)) {
    return mostrarError("Saldo insuficiente", "danger");
  }

  const operacion = crearOperacion(activoSeleccionado, datos, tipoOperacion);
  portfolioReal.agregarOperacion(operacion);

  actualizarSaldoPortfolio();
  renderPortfolioTable();
  limpiarPopupCompra();

  popup.classList.add("popup-hidden");
  mostrarError(
    tipoOperacion === "compra"
      ? "Compra realizada con éxito"
      : "Corto realizado con éxito",
    "success",
  );
}

// auxs realizarCompra:

function limpiarPopupCompra() {
  popupImporte.value = "";
  popupSL.value = "";
  popupTP.value = "";
  popupCostoApertura.textContent = "-";
  popupCantActivo.textContent = "-";
  popupSaldo.textContent = formatCurrency(portfolioReal.getSaldoNoInvertido());

  // Reset apalancamiento
  const apButtons = document.querySelectorAll(".ap-btn");
  apButtons.forEach((b) => b.classList.remove("selected"));

  const x1 = document.querySelector('.ap-btn[data-x="1"]');
  if (x1) x1.classList.add("selected");
}

function obtenerActivoDesdePopup() {
  const idActivo = popupAbreviacion.textContent.trim();
  return activos.find((a) => a.idActivo === idActivo);
}

function obtenerDatosCompra() {
  const importe = parseFloat(popupImporte.value) || 0;
  if (importe <= 0) {
    mostrarError("Ingrese un importe válido");
    return null;
  }

  const precio = parsePrecio(popupPrecioActual.textContent);
  if (!precio || precio <= 0) {
    mostrarError("Precio inválido");
    return null;
  }

  const apalancamiento = obtenerApalancamientoSeleccionado();

  const comision = importe * 0.003;
  const totalAFacturar = importe + comision;

  const exposicionReal = importe * apalancamiento;
  const unidades = exposicionReal / precio;

  const sl = popupSL.value > 0 ? parseFloat(popupSL.value) : null;
  const tp = popupTP.value > 0 ? parseFloat(popupTP.value) : null;

  return {
    importe,
    precio,
    apalancamiento,
    comision,
    totalAFacturar,
    exposicionReal,
    unidades,
    slRaw: sl,
    tpRaw: tp,
  };
}

function validarSaldo(totalAFacturar) {
  return totalAFacturar <= portfolioReal.getSaldoNoInvertido();
}

function crearOperacion(activo, d, tipoOperacion) {
  return new Operacion({
    id: crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()),
    activo: activo,
    tipo: tipoOperacion,
    montoOriginal: d.importe,
    comision: d.comision,
    apalancamiento: d.apalancamiento,
    cantidad: d.unidades,
    precioEntrada: d.precio,
    fechaEntrada: new Date(),
    valorEntradaReal: d.exposicionReal,
    stopLoss: d.slRaw,
    takeProfit: d.tpRaw,
  });
}

function actualizarSaldoPortfolio() {
  //-----------------------------------------------------------
  portfolioReal.recompute();
  const saldoNoInv = portfolioReal.getSaldoNoInvertido();
  const saldoInv = portfolioReal.getSaldoInvertido();
  const saldoTotal = portfolioReal.getSaldoTotal();
  const beneficio = portfolioReal.getBeneficio();

  actualizarElementoTexto(
    document.getElementById("saldoDispoUsuario"),
    saldoNoInv,
  );
  actualizarElementoTexto(
    document.getElementById("saldoDispoPortfolio"),
    saldoNoInv,
  );
  actualizarElementoTexto(
    document.getElementById("totalInvertidoPortfolio"),
    saldoInv,
  );
  actualizarElementoTexto(
    document.getElementById("beneficioPortfolio"),
    beneficio,
  );
  actualizarElementoTexto(
    document.getElementById("valorPortfolio"),
    saldoTotal,
  );

  actualizarElementoConColor(
    document.getElementById("valorPortfolioInicio"),
    saldoTotal,
  );
  actualizarElementoConColor(
    document.getElementById("beneficioPortfolioInicio"),
    beneficio,
  );
}

function chequearStopsYTargets() {
  if (!portfolioReal) return;

  const ops = portfolioReal.getOperaciones();

  ops.forEach((op) => {
    if (op.cerrada) return;

    const precioActual = op.activo.getPrecioActual();
    const sl = op.stopLoss;
    const tp = op.takeProfit;

    let debeCerrar = false;
    let motivo = "";

    if (sl !== null && op.calcularBenef(precioActual) * -1 >= sl) {
      debeCerrar = true;
      motivo = "Stop-loss";
    }

    if (!debeCerrar && tp !== null && op.calcularBenef(precioActual) >= tp) {
      debeCerrar = true;
      motivo = "Take-profit";
    }

    if (debeCerrar) {
      portfolioReal.cerrarOperacion(op.id, precioActual, motivo);

      actualizarSaldoPortfolio();
      renderPortfolioTable();
      renderHistorialTable();

      mostrarError(
        `Operación cerrada automáticamente por ${motivo}`,
        motivo === "Stop-loss" ? "warning" : "success",
      );
    }
  });
}

function mostrarError(msg, tipo = "danger") {
  //aca hubo ayuda de chatito para no tener que hacer mas funciones
  const box = document.getElementById("globalMessage");
  if (!box) return;

  box.className = "alert show alert-" + tipo; //para variar color
  box.textContent = msg;
  box.classList.remove("d-none");

  setTimeout(() => {
    box.classList.add("d-none");
    box.classList.remove("show");
  }, 3000); //desp de 3secs desaparece
}

function renderPortfolioTable() {
  const tbody = document.getElementById("tabla-activos");
  if (!tbody) return;
  tbody.innerHTML = "";

  const ops = portfolioReal.getOperaciones().filter((op) => !op.cerrada);
  ops.forEach((op) => {
    // precio actual del activo referido (si existe)
    const precioActual = op.activo ? op.activo.getPrecioActual() : 0;
    const valorActual = precioActual * op.cantidad;
    const pl = op.calcularBenef(precioActual);
    const plPorc = op.calcularBenefPorc(precioActual);

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${op.activo.nombre} (${op.activo.idActivo})</td>
      <td>$${Number(precioActual).toLocaleString()}</td>
      <td>${op.cantidad.toFixed(6)}</td>
      <td>$${Number(valorActual).toFixed(2)}</td>
      <td class="${pl >= 0 ? "text-success" : "text-danger"}">$${pl.toFixed(2)}</td>
      <td class="${plPorc >= 0 ? "text-success" : "text-danger"}">${plPorc.toFixed(2)}%</td>
      <td><button class="btn btn-sm btn-outline-danger cerrar-op" data-id="${op.id}">Cerrar</button></td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll(".cerrar-op").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.id;
      const op = portfolioReal.getOperaciones().find((o) => o.id === id);
      if (!op) {
        mostrarError("Operación no encontrada", "danger");
        return;
      }
      const precioActual = op.activo.getPrecioActual();
      portfolioReal.cerrarOperacion(id, precioActual, "Manual");

      actualizarSaldoPortfolio();
      renderPortfolioTable();
      renderHistorialTable();
      mostrarError("Operación cerrada manualmente", "success");
    });
  });
}

const btnDepositar = document.querySelector("#btnDepositar");
btnDepositar.onclick = depositarMonto;

function depositarMonto() {
  let depositoId = document.getElementById("montoDeposito");
  let deposito = parseInt(depositoId.value);
  if (!Number.isNaN(deposito) && deposito > 0) {
    portfolioReal.actualizarSaldoNoInv(deposito);
    actualizarSaldoPortfolio();
  } else {
    mostrarError("Monto de deposito invalido", "danger");
  }
}

const btnRetirar = document.querySelector("#btnRetirar");
btnRetirar.onclick = retirarMonto;

function retirarMonto() {
  let retiroId = document.getElementById("montoRetiro");
  let retiro = parseInt(retiroId.value);
  if (
    !Number.isNaN(retiro) &&
    retiro <= portfolioReal.getSaldoNoInvertido() &&
    retiro > 0
  ) {
    portfolioReal.actualizarSaldoNoInv(-retiro);
    actualizarSaldoPortfolio();
  } else {
    mostrarError("Monto de retiro invalido", "danger");
  }
}
function renderHistorialTable() {
  const tbody = document.getElementById("tabla-historial");
  if (!tbody || !portfolioReal) return;

  tbody.innerHTML = "";

  const cerradas = portfolioReal.getOperaciones().filter((op) => op.cerrada);

  cerradas.forEach((op) => {
    const precioEntrada = op.precioEntrada;
    const precioCierre = op.precioCierre || op.activo.getPrecioActual();
    const pl = op.calcularBenef(precioCierre);
    const plPorc = op.calcularBenefPorc(precioCierre);

    const fechaEnt = op.fechaEntrada
      ? new Date(op.fechaEntrada).toLocaleString()
      : "-";
    const fechaCie = op.fechaCierre
      ? new Date(op.fechaCierre).toLocaleString()
      : "-";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${op.activo.nombre} (${op.activo.idActivo})</td>
      <td>${op.tipo}</td>
      <td>${op.cantidad.toFixed(6)}</td>
      <td>$${precioEntrada.toFixed(2)}</td>
      <td>$${precioCierre.toFixed(2)}</td>
      <td class="${pl >= 0 ? "text-success" : "text-danger"}">
        $${pl.toFixed(2)}
      </td>
      <td class="${plPorc >= 0 ? "text-success" : "text-danger"}">
        ${plPorc.toFixed(2)}%
      </td>
      <td>${op.motivoCierre || "-"}</td>
      <td>${fechaEnt}</td>
      <td>${fechaCie}</td>
    `;
    tbody.appendChild(tr);
  });
}
