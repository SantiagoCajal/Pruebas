# Informe Académico 2

## Selección de Funcionalidades

En esta segunda entrega, dado el tiempo disponible, se decidió priorizar los funcionamientos básicos de un broker. Aquellos que le permiten al usuario ejecutar operaciones básicas (compra y corto) y visualizar el impacto de esas operaciones en su portfolio.
La elección se hizo tomando como base los RF definidos en el informe_1.md, los user persona (en especial Juan y Martín) y las necesidades observadas en la entrevista y en la ingeniería inversa de brokers reales.

## Funcionalidades priorizadas

Las funcionalidades implementadas (o parcialmente implementadas) fueron:

### RF14 – Descubrir

Se implementó una sección **Descubrir** donde el usuario puede:

- Ver una tabla con todos los activos disponibles (activos definidos en `data.js`)
- Visualizar nombre, abreviatura, precio actual, capitalización y variación porcentual
- Filtrar por tipo de activo (acciones, criptos, etc.)
- Filtrar activos mediante un campo que actualiza la tabla mostrando únicamente aquellos que coinciden con el texto ingresado

### RF3 – Ejecución de operaciones

Desde **Descubrir** se puede abrir un popup de operación que permite:

- Elegir el tipo de operación: compra o corto
- Especificar el importe a invertir
- Aplicar apalancamiento (x1, x2, x3, x5)
- Calcular automáticamente:
  - Comisión de apertura (0,3% del importe)
  - Cantidad de unidades del activo
  - Saldo restante luego de la operación
- Configurar opcionalmente stop-loss y take-profit
- Ejecutar la operación sólo si hay saldo disponible suficiente

Además, se implementó:

- Cierre manual de operaciones desde la tabla del portfolio
- Cierre automático de operaciones cuando se alcanza el stop-loss o el take-profit

### RF2 – Portfolio

La clase **Portfolio** tiene en cuenta:

#### Saldos:

- saldoNoInvertido (dinero disponible)
- saldoInvertido (monto en operaciones abiertas)
- beneficio (ganancia/pérdida no realizada de operaciones abiertas)
- saldoTotal (combinación de los anteriores)

#### Gestión de operaciones:

- Agregar nuevas operaciones
- Cerrar operaciones
- Recalcular el estado del portfolio

En la interfaz, se implementó:

- Tabla de operaciones abiertas con:
  - Activo, cantidad, precio actual, valor total (precio de compra + Perdida/Beneficio), Perdida/Beneficio en monto y en porcentaje.
  - Botón “Cerrar” que permite el cierre manual.

- Tabla de historial de operaciones (contiene las operaciones cerradas) con:
  - Activo, tipo (compra o corto), unidades, precio de entrada y de cierre, Perdida/Beneficio en monto y porcentaje, motivo de cierre y fechas de entrada y cierre.

- Panel de resumen (en el panel de inicio) con:
  - Saldo disponible, valor actual, beneficio/perdida actual

### Gestión básica de fondos (parcial de RF5 – Wallet y gestión de pagos)

Aunque no se implementó completamente medios de pago, sí se agregó una forma de depositar o retirar un monto de dinero del broker, esta funcionalidad se creó de forma superficial con objetivo de no tener que recargar el broker si el usuario se queda sin dinero, pensada para los testers principalmente.

## Mapa priorizado de funcionalidades

### Prioridad alta (implementadas)

- RF14 – Descubrir
- RF3 – Ejecución de operaciones (compra y corto con SL/TP básico)
- RF2 – Portfolio
- Parte de RF5 – Depósito/retiro simple de fondos

### Prioridad media (no implementadas)

### Prioridad baja (no implementadas)

Las funcionalidades no incluidas se descartaron para esta entrega con el objetivo de cerrar una version consistente y testeable: con un dominio sólido, simulación de mercado (activos y precios), ejecución básica de órdenes y visualización clara para el usuario.

---

## Usabilidad y Accesibilidad

La construcción de la interfaz de usuario (UI) y la experiencia de usuario (UX) del broker fue desarrollada siguiendo un proceso iterativo que combinó el análisis de brokers reales, principios de diseño moderno y criterios de accesibilidad reconocidos. El objetivo fue crear un entorno intuitivo, consistente y fácil de usar, manteniendo una estética profesional y agradable para el usuario promedio de plataformas financieras.

### Diseño de Interfaz (UI)

La UI fue influenciada directamente por un análisis de ingeniería inversa realizado sobre múltiples brokers del mercado. A partir de este estudio se identificaron patrones comunes:

- Uso de una **sidebar fija** para navegación rápida y accesible.  
- **Distribución modular:** panel principal, portafolio, panel de operación y alertas.  
- **Tipografía limpia y legible**, pensada para largas sesiones de uso.  
- **Componentes estandarizados** para mantener consistencia visual entre pantallas.  

Antes de implementar cualquier componente, la interfaz pasó por una etapa de maquetado en **wireframes**, lo que permitió evaluar disposición, proporciones y ritmo visual sin distraerse con detalles estéticos.

#### Panel de Inicio:

![Panel de Inicio](./imagenes/inicio2.png)

#### Panel de Descubrir

![Panel de Descubrir](./imagenes/descubrir2.png)

#### Panel de Portfolio

![Panel de Portfolio](./imagenes/portfolio2.png)

#### Panel de Operacion

![Panel de Operacion](./imagenes/operacion2.png)

### Experiencia de Usuario (UX)

Todo el flujo fue diseñado para que el usuario pueda operar de forma natural, reduciendo al mínimo la fricción cognitiva.

Principios de UX aplicados:

- **Visibilidad del estado del sistema:** Cada acción actualiza inmediatamente los valores, precios y confirmaciones.  
- **Consistencia y estándares:** Se mantuvieron patrones visuales uniformes a lo largo de todos los módulos para reducir tiempos de aprendizaje.  
- **Prevención de errores:**  
  - Inputs numéricos restringidos a valores válidos.  
  - Botones desactivados cuando faltan datos o hay inconsistencias.  

### Principios de Usabilidad

Se aplicaron directamente varios principios de usabilidad para medir y mejorar la interfaz:

- **Visibilidad del estado:** El usuario siempre ve su inversión actual, el porcentaje de beneficio/pérdida y el precio actualizado en tiempo real.  
- **Correspondencia con el mundo real:** Etiquetas como *“Precio actual”*, *“Inversión total”* o *“Cerrar posición”* utilizan terminología estándar del sector financiero.  
- **Control y libertad del usuario:** Los pop-ups pueden cerrarse fácilmente; no hay acciones irreversibles.  
- **Consistencia:** Botones, colores, íconos y espaciados mantienen un patrón uniforme en todas las vistas.  
- **Prevención de errores:** No se permiten montos negativos, compras sin capital o datos inconsistentes.

### Accesibilidad

Se consideraron criterios clave de accesibilidad:

- **Contraste adecuado:** La paleta elegida cumple con los niveles AA para texto crítico.  
- **Navegación clara:** La sidebar permite acceder a todas las secciones con pocas interacciones.  
- **Interfaz responsive y escalable:** Aunque la plataforma fue diseñada principalmente para computadora, cuenta con reglas de estilo que permiten una adaptación fluida a pantallas pequeñas.

---

## Calidad de código

### Herramientas

Se utilizó **ESLint** como herramienta principal de análisis estático de código y **Prettier** para el formateo automático.  
Mediante el comando `npm run lint` se corregían automáticamente errores de indentación y se señalaban *warnings* y *errores* según las reglas establecidas en la configuración de ESLint, las cuales fueron respetadas de forma consistente durante el desarrollo.

### Estándares de calidad seguidos

Además de las reglas proporcionadas por ESLint, se aplicaron criterios propios del equipo para mantener un código uniforme y legible:

- No se definen variables que no sean utilizadas.
- Las funciones tienen un máximo de **18 declaraciones**, promoviendo su división en funciones más pequeñas para mejorar la legibilidad y evitar duplicación de código.
- Las variables se nombran de forma **nemotécnica** y utilizando **camelCase**.
- Uso de **Prettier** para asegurar consistencia en la indentación, espacios y estilo general.
- Implementación de **pruebas unitarias** para validar el comportamiento del dominio.
- División clara de responsabilidades mediante el uso de distintas clases y módulos.

### Estructura del código

El código se organizó en dos carpetas principales dentro de `src`: `domain` e `interface`, siguiendo un enfoque de separación de responsabilidades (UI vs lógica de negocio).

#### Domain

Incluye las clases, estructuras y lógica relacionadas con las reglas del negocio.  
Aquí se encuentran:

- Las clases del dominio (Activo, Operación, Portfolio).
- La data inicial de activos precargados.
- Toda la lógica que no pertenece a la interfaz.
- Las pruebas unitarias ubicadas dentro de la carpeta `test`.

#### Interface

Contiene todo lo relacionado con la interfaz de usuario:

- El archivo HTML.
- Hojas de estilo e imágenes.
- El archivo `main.js`, encargado de gestionar la interacción dinámica entre la UI y el dominio, incluyendo actualizaciones reactivas de estilos y elementos visuales.


---

## Pruebas Unitarias

Se usan las librerías de Jest con el fin de realizar pruebas unitarias sobre todas las clases del dominio, evitando de mejor manera posibles bugs. Se logró un 100% de cobertura, logrando pasar los tests de forma correcta.

![Cobertura de pruebas](imagenes/coverage.png)

---

## Descripción del Trabajo Individual

Decidimos hacer el reporte de trabajo individual haciendo un resumen de lo que aportó cada integrante en esta entrega, roles y demás detalles, ya que sería poco realista hacer un desglose por fechas y horas exactas, siendo que el trabajo fue muy intercalado entre los integrantes, incluso a veces interfiriendo más de uno en la misma tarea.

### Interfaz y UX/UI

El primer boceto de la interfaz fue reutilizado de la entrega anterior, con modificaciones más que nada en la paleta de colores y tipografía, con la participación principal de Joaquín Ramírez, en ese aspecto. Luego, también hizo la primera parte que fue hacer el sidebar, para ir probando cada pestaña, aunque cuando decidimos hacer que sea desplegable para móvil participamos los tres integrantes en hacerlo funcionar.
Luego de la pestaña "Portfolio" se encargó Manuela Campón, de "Inicio" Joaquín Ramírez y de "Descubrir" Nicolás Silva.

### Funcionalidades

Decidimos repartirnos a cada uno una clase principal, "Activo" Manuela, "Portfolio" Nicolás y "Operación" Joaquín, aunque al ir haciendo distintas funcionalidades las primeras bases de cada clase fueron modificadas por todos los integrantes a conveniencia. La parte de data, con la inicialización de activos y el cambio de precios fue realizada por Joaquín.
Luego las funcionalidades de cada sección coinciden en su mayoría con las de la interfaz, en cuanto a quien se encargó principalmente. El apartado del popup para realizar operaciones fue realizado entre Silva y Campón.
Hubo iniciativas más allá de lo planeado, como la pestaña historial, realizada por Campón o la de medios de pago por Silva y Ramírez, improvisadas en el camino, según correcciones u observaciones propias.
En cuánto a todo lo incluido en el main, es muy variado, hubo muchos ajustes y correcciones entre los tres integrantes, incluso en funcionalidades ajenas, donde quedó algo pendiente, como un caso límite a cubrir.

### Testing

Las pruebas unitarias en general de las clases del dominio fueron realizadas principalmente por Nicolás, con la colaboración de Ramírez. 
En cuanto a los casos de prueba por casos de uso, fue realizado en conjunto entre Ramirez y Campón, mientras que Silva definió los casos de prueba exploratoria para que luego cada integrante realice algunas de ellas.
Reportes de issues y evaluación global de calidad decidimos hacerlos en conjunto los tres integrantes.

---

## Reflexión

Ya estabamos bastante acostumbrados a trabajar en equipo desde la entrega anterior, por lo que la organización y comunicación fluyó de manera natural. Tuvimos alguna complicación en a veces tener que meternos en ramas ajenas para corregir errores o agregar detalles, que terminamos resolviendo con buena comunicación, que a veces más que un error en conjunto, puede ser un descuido de algún integrante, como olvidarse de cambiar de rama y hacer código o cosas por el estilo.
Por lo general tratamos de dividir los trabajos, en lo que mejor podía aportar cada uno, pudiendo trabajar en paralelo, pero por lo general en llamada, cosa de estar todos al tanto de los avances y poder ayudarnos en caso de dudas o problemas, o si no estamos en llamada, tratar de avisar en que se avanzó, cosa de no chocarnos entre nosotros.

---
