# 🚀 Proyecto 2025 S2

## RF implementados:
**RF2 – Portfolio**
- Idea original: El sistema debe tener una seccíon portfolio donde se muestren los activos en posesión del usuario con su valor actual, variación respecto al precio de compra, saldo invertido y rendimiento acumulado total y por activo. A su vez debe calcular automáticamente el beneficio neto.    
- Realidad: Se cumple 

**RF3 – Ejecución de operaciones (compra y corto con SL/TP básico)**
- Idea original: El sistema debe permitir realizar operaciones con activos en tiempo real (compra, venta o posiciones cortas), incluyendo el uso de apalancamiento cuando corresponda. Las operaciones ejecutadas generarán transacciones asociadas al portfolio del usuario. 
- Realidad: Se cumple       

**RF14 – Descubrir**  
- Idea original: El sistema debe ofrecer una sección "Descubrir" que permita al usuario explorar y buscar los diferentes activos registrados en el broker (acciones, criptomonedas, ETFs, bonos, entre otros). Debe incluir opciones de filtrado por categoría, nombre y nivel de riesgo, asi como herramientas de búsqueda avanzada. En esta sección, el usuario debe poder acceder a información detallada de cada activo (como gráficos de rendimiento, precio histórico, volumen y capitalización) y tener la posibilidad de realizar operaciones de compra y venta directamente desde allí. 
- Realidad: No se filtra por nivel de riesgo, no se visualizan gráficos, precio histórico ni volumen

**Parte de RF5 – Depósito/retiro simple de fondos**
- Idea original: El sistema debe permitir realizar depósitos, retiros y mostrar saldos en monedas y criptomonedas. Además, el usuario debe poder administrar métodos de pago vinculados (tarjetas, wallets). 
- Realidad: Aunque no se implementó completamente medios de pago, sí se agregó una forma de depositar o retirar un monto de dinero del broker, esta funcionalidad se creó de forma superficial con objetivo de no tener que recargar el broker si te quedas sin dinero, pensada para los testers principalmente. 

**Aclaración**
El sistema de activos esta diseñado para actualizarse cada 10 segundos.