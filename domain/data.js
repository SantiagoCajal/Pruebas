import { Activo } from "../domain/Activo.js";

export const activos = [
  new Activo(
    "NVDA",
    "NVIDIA Corporation",
    "Acciones",
    new Map([
      ["2025-11-01", 170.32],
      ["2025-11-02", 177.45],
      ["2025-11-03", 180.63],
      ["2025-11-04", 179.9],
      ["2025-11-05", 182.14],
    ]),
    "imagenes/nvidia.png",
  ),

  new Activo(
    "BTC",
    "Bitcoin",
    "Crypto",
    new Map([
      ["2025-11-01", 109000],
      ["2025-11-02", 111000],
      ["2025-11-03", 110500],
      ["2025-11-04", 112000],
      ["2025-11-05", 111000],
    ]),
    "imagenes/btc.png",
  ),

  new Activo(
    "AAPL",
    "Apple Inc.",
    "Acciones",
    new Map([
      ["2025-11-01", 145.09],
      ["2025-11-02", 146.5],
      ["2025-11-03", 147.3],
      ["2025-11-04", 148.0],
      ["2025-11-05", 149.2],
    ]),
    "imagenes/aapl.png",
  ),

  new Activo(
    "ETH",
    "Ethereum",
    "Crypto",
    new Map([
      ["2025-11-01", 3800],
      ["2025-11-02", 3700],
      ["2025-11-03", 3500],
      ["2025-11-04", 3200],
      ["2025-11-05", 3000],
    ]),
    "imagenes/eth.png",
  ),

  new Activo(
    "TSLA",
    "Tesla, Inc.",
    "Acciones",
    new Map([
      ["2025-11-01", 720.5],
      ["2025-11-02", 730.0],
      ["2025-11-03", 740.25],
      ["2025-11-04", 735.0],
      ["2025-11-05", 745.5],
    ]),
    "imagenes/tesla.png",
  ),

  new Activo(
    "LTC",
    "Litecoin",
    "Crypto",
    new Map([
      ["2025-11-01", 150],
      ["2025-11-02", 155],
      ["2025-11-03", 160],
      ["2025-11-04", 158],
      ["2025-11-05", 162],
    ]),
    "imagenes/ltc.png",
  ),

  new Activo(
    "MSFT",
    "Microsoft Corporation",
    "Acciones",
    new Map([
      ["2025-11-01", 300.0],
      ["2025-11-02", 305.5],
      ["2025-11-03", 310.0],
      ["2025-11-04", 308.0],
      ["2025-11-05", 312.5],
    ]),
    "imagenes/msft.png",
  ),

  new Activo(
    "XRP",
    "Ripple",
    "Crypto",
    new Map([
      ["2025-11-01", 0.75],
      ["2025-11-02", 0.78],
      ["2025-11-03", 0.8],
      ["2025-11-04", 0.77],
      ["2025-11-05", 0.79],
    ]),
    "imagenes/xrp.png",
  ),

  new Activo(
    "GLD",
    "SPDR Gold Shares",
    "Materias Primas",
    new Map([
      ["2025-11-01", 170.0],
      ["2025-11-02", 172.5],
      ["2025-11-03", 171.0],
      ["2025-11-04", 173.0],
      ["2025-11-05", 174.5],
    ]),
    "imagenes/gold.png",
  ),

  new Activo(
    "TLT",
    "iShares 20+ Year Treasury Bond ETF",
    "Bonos",
    new Map([
      ["2025-11-01", 150.0],
      ["2025-11-02", 151.5],
      ["2025-11-03", 152.0],
      ["2025-11-04", 151.0],
      ["2025-11-05", 152.5],
    ]),
    "imagenes/ishares.png",
  ),

  new Activo(
    "VOO",
    "Vanguard S&P 500 ETF",
    "ETF",
    new Map([
      ["2025-11-01", 400.0],
      ["2025-11-02", 402.5],
      ["2025-11-03", 401.0],
      ["2025-11-04", 403.0],
      ["2025-11-05", 404.5],
    ]),
    "imagenes/voo.png",
  ),

  new Activo(
    "AMZN",
    "Amazon.com, Inc.",
    "Acciones",
    new Map([
      ["2025-11-01", 135.0],
      ["2025-11-02", 137.1],
      ["2025-11-03", 136.2],
      ["2025-11-04", 138.8],
      ["2025-11-05", 139.4],
    ]),
    "imagenes/amzn.png",
  ),

  new Activo(
    "SOL",
    "Solana",
    "Crypto",
    new Map([
      ["2025-11-01", 155],
      ["2025-11-02", 160],
      ["2025-11-03", 158],
      ["2025-11-04", 162],
      ["2025-11-05", 165],
    ]),
    "imagenes/sol.png",
  ),

  new Activo(
    "META",
    "Meta Platforms",
    "Acciones",
    new Map([
      ["2025-11-01", 310],
      ["2025-11-02", 312],
      ["2025-11-03", 315],
      ["2025-11-04", 318],
      ["2025-11-05", 320],
    ]),
    "imagenes/meta.png",
  ),

  new Activo(
    "BNB",
    "Binance Coin",
    "Crypto",
    new Map([
      ["2025-11-01", 570],
      ["2025-11-02", 580],
      ["2025-11-03", 575],
      ["2025-11-04", 590],
      ["2025-11-05", 600],
    ]),
    "imagenes/bnb.png",
  ),

  new Activo(
    "JPM",
    "JPMorgan Chase & Co.",
    "Acciones",
    new Map([
      ["2025-11-01", 148],
      ["2025-11-02", 150],
      ["2025-11-03", 149],
      ["2025-11-04", 151],
      ["2025-11-05", 153],
    ]),
    "imagenes/jpm.png",
  ),

  new Activo(
    "ADA",
    "Cardano",
    "Crypto",
    new Map([
      ["2025-11-01", 0.42],
      ["2025-11-02", 0.44],
      ["2025-11-03", 0.45],
      ["2025-11-04", 0.43],
      ["2025-11-05", 0.46],
    ]),
    "imagenes/ada.png",
  ),

  new Activo(
    "BRK-A",
    "Berkshire Hathaway",
    "Acciones",
    new Map([
      ["2025-11-01", 551000],
      ["2025-11-02", 553000],
      ["2025-11-03", 555500],
      ["2025-11-04", 558000],
      ["2025-11-05", 560000],
    ]),
    "imagenes/brka.png",
  ),

  new Activo(
    "DOGE",
    "Dogecoin",
    "Crypto",
    new Map([
      ["2025-11-01", 0.095],
      ["2025-11-02", 0.098],
      ["2025-11-03", 0.1],
      ["2025-11-04", 0.097],
      ["2025-11-05", 0.102],
    ]),
    "imagenes/doge.png",
  ),

  new Activo(
    "QQQ",
    "Invesco QQQ Trust",
    "ETF",
    new Map([
      ["2025-11-01", 380],
      ["2025-11-02", 382],
      ["2025-11-03", 385],
      ["2025-11-04", 383],
      ["2025-11-05", 387],
    ]),
    "imagenes/qqq.png",
  ),

  new Activo(
    "ARKK",
    "ARK Innovation ETF",
    "ETF",
    new Map([
      ["2025-11-01", 50],
      ["2025-11-02", 51.2],
      ["2025-11-03", 52.1],
      ["2025-11-04", 51.8],
      ["2025-11-05", 52.5],
    ]),
    "imagenes/arkk.png",
  ),

  new Activo(
    "VNQ",
    "Vanguard Real Estate ETF",
    "ETF",
    new Map([
      ["2025-11-01", 95],
      ["2025-11-02", 96],
      ["2025-11-03", 95.5],
      ["2025-11-04", 97],
      ["2025-11-05", 98.3],
    ]),
    "imagenes/vnq.png",
  ),

  new Activo(
    "SPY",
    "SPDR S&P 500 ETF",
    "ETF",
    new Map([
      ["2025-11-01", 460],
      ["2025-11-02", 462],
      ["2025-11-03", 459],
      ["2025-11-04", 463],
      ["2025-11-05", 465],
    ]),
    "imagenes/spy.png",
  ),

  new Activo(
    "IEF",
    "iShares 7-10 Year Treasury Bond ETF",
    "Bonos",
    new Map([
      ["2025-11-01", 94],
      ["2025-11-02", 94.3],
      ["2025-11-03", 94.1],
      ["2025-11-04", 94.5],
      ["2025-11-05", 95],
    ]),
    "imagenes/ishares.png",
  ),

  new Activo(
    "HYG",
    "High Yield Corporate Bond ETF",
    "Bonos",
    new Map([
      ["2025-11-01", 76],
      ["2025-11-02", 76.4],
      ["2025-11-03", 75.8],
      ["2025-11-04", 76.7],
      ["2025-11-05", 77.1],
    ]),
    "imagenes/bond.png",
  ),

  new Activo(
    "BND",
    "Vanguard Total Bond Market ETF",
    "Bonos",
    new Map([
      ["2025-11-01", 72],
      ["2025-11-02", 72.3],
      ["2025-11-03", 72.1],
      ["2025-11-04", 72.6],
      ["2025-11-05", 73],
    ]),
    "imagenes/bond.png",
  ),

  new Activo(
    "TLH",
    "iShares 10-20 Year Treasury Bond ETF",
    "Bonos",
    new Map([
      ["2025-11-01", 115],
      ["2025-11-02", 115.6],
      ["2025-11-03", 115.2],
      ["2025-11-04", 116],
      ["2025-11-05", 116.7],
    ]),
    "imagenes/ishares.png",
  ),

  new Activo(
    "OIL",
    "United States Oil Fund (USO)",
    "Materias Primas",
    new Map([
      ["2025-11-01", 72],
      ["2025-11-02", 73],
      ["2025-11-03", 74],
      ["2025-11-04", 73.5],
      ["2025-11-05", 75],
    ]),
    "imagenes/oil.png",
  ),

  new Activo(
    "SLV",
    "iShares Silver Trust",
    "Materias Primas",
    new Map([
      ["2025-11-01", 22],
      ["2025-11-02", 22.5],
      ["2025-11-03", 23],
      ["2025-11-04", 22.7],
      ["2025-11-05", 23.2],
    ]),
    "imagenes/silver.png",
  ),

  new Activo(
    "CORN",
    "Teucrium Corn Fund",
    "Materias Primas",
    new Map([
      ["2025-11-01", 26],
      ["2025-11-02", 26.2],
      ["2025-11-03", 25.9],
      ["2025-11-04", 26.3],
      ["2025-11-05", 27],
    ]),
    "imagenes/corn.png",
  ),

  new Activo(
    "WHEAT",
    "Teucrium Wheat Fund",
    "Materias Primas",
    new Map([
      ["2025-11-01", 7.5],
      ["2025-11-02", 7.8],
      ["2025-11-03", 7.7],
      ["2025-11-04", 7.9],
      ["2025-11-05", 8.1],
    ]),
    "imagenes/wheat.png",
  ),
];

export function actualizarPreciosRandom(activos) {
  activos.forEach((a) => {
    const precioActual = a.getPrecioActual();

    // variación entre -3% y +3%
    const variacion = (Math.random() * 6 - 3) / 100;

    const nuevoPrecio = precioActual * (1 + variacion);

    a.registrarPrecio(nuevoPrecio);
  });
}
