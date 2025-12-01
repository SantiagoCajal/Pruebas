# Informe Testing

- Link a Repositorio Testeado:
  [Link](https://github.com/IngSoft-FIS-2025-2/proyecto-garcia-clavere-macchi)

---

## Casos de Prueba

**Configuración del entorno de pruebas**:
  - Sistema operativo: Windows 11.
  - Navegador probado: Google Chrome.
  - Datos de prueba empleados.

### Casos de uso

#### CU-01: Navegar entre secciones

- **Nombre:** Navegación entre pantallas.
- **Autor:** Joaquín Ramírez
- **Fecha:** 28/11/25
- **Descripción:** El usuario interactúa con los botones de navegación para cambiar entre las pantallas "Inicio", "Billetera" e "Historial". El sistema oculta la vista actual y muestra la nueva sección seleccionada.
- **Actor:** Usuario.
- **Pre-condiciones:**
  - La aplicación debe estar cargada correctamente.
  - Deben de ser visibles los botones de navegación.
- **Flujo Normal:**
  1. El sistema muestra por defecto la pantalla de inicio.
  2. El usuario selecciona un botón de navegación.
  3. El sistema muestra la pantalla correspondiente y oculta las demás.
- **Excepciones:**
  - E1: Error al cargar recursos de la vista.
  - E2: Fallo del navegador que impide actualizar la pantalla.
- **Post-condiciones:**
  - La sección seleccionada queda visible para el usuario.

#### CU-02: Comprar un activo

- **Nombre:** Simulación de compra.
- **Autor:** Joaquín Ramírez
- **Fecha:** 28/11/25
- **Descripción:** El usuario presiona el botón "Comprar¨ asociado a un activo listado en la pantalla de Inicio. El sistema registra la acción. 
- **Actor:** Usuario.
- **Pre-condiciones:**
  - El usuario debe estar en la pantalla "Inicio".
  - Debe existir un botón "Comprar" asociado al activo.
- **Flujo Normal:**
  1. El sistema muestra por defecto la pantalla de inicio.
  2. El usuario presiona el boton "Comprar" de un activo.
  3. El sistema ejecuta la lógica asociada (sumar al historial, actualizar saldo, ingresar activo a la billetera).
  4. El sistema actualiza el saldo disponible y activa el boton de "Vender".
- **Flujo Alternativo (acción no implementada):**
  - 2.1: El usuario presiona el boton "Comprar" de un activo.
  - 3.1: No ocurre ninguna acción visible.
- **Excepciones:**
  - E1: La función asociada al botón falla (error JavaScript).
  - E2: El botón no se renderiza correctamente.
- **Post-condiciones:**
  - Se registra la compra correctamente.
  
#### CU-03: Vender un activo

- **Nombre:** Simulación de venta.
- **Autor:** Joaquín Ramírez
- **Fecha:** 28/11/25
- **Descripción:** Desde la pantalla "Billetera", el usuario presiona "Vender" sobre un activo disponible. El sistema procesa la acción. 
- **Actor:** Usuario.
- **Pre-condiciones:**
  - El usuario debe estar en la pantalla "Billetera".
  - Debe existir al menos un activo que pueda venderse.
- **Flujo Normal:**
  1. El usuario accede a la pantalla "Billetera".
  2. el usuario presiona el botón "Vender" asociado a un activo.
  3. El sistema ejecuta la lógica correspondiente (restar cantidad de activo en Billetera, sumar saldo disponible e ingresar al historial la venta).
  4. El sistema permanece en "Billetera".
- **Flujo Alternativo (acción no implementada):** 
  - 2.1: La lista aparece vacía.
  - 3.1: No se muestra ningún botón "Vender".
- **Excepciones:**
  - E1: La función asociada al botón falla (error JavaScript).
  - E2: El botón no se renderiza correctamente.
- **Post-condiciones:**
  - Se actualiza la Billetera.
  - Se registra la accion.


## Casos de prueba

| ID   | CU     | Descripción / Propósito                                                                 | Datos de entrada                                                | Pasos                                                                                                                                                                                   | Resultado esperado                                                                                                                                                              | Resultado obtenido |
|------|--------|------------------------------------------------------------------------------------------|------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------|
| CP-01| CU-01  | Verificar navegación de Inicio → Billetera (flujo normal) | Click en botón “Billetera” | 1) Abrir la aplicación 2) Verificar que se muestra “Inicio” 3) Hacer click en el botón “Billetera” del menú de navegación | Se oculta la vista de “Inicio” y se muestra la sección “Billetera” completa con su contenido inicial | Funciona correctamente, al hacer click en “Billetera” la aplicación oculta la pantalla de Inicio y muestra la pantalla de Billetera sin errores |
| CP-02| CU-01  | Verificar navegación de Inicio → Historial (flujo normal) | Click en el botón “Historial” | 1) Abrir la aplicación 2) Verificar que se muestra “Inicio” 3) Hacer click en el botón “Historial” | Se oculta la vista de “Inicio” y se muestra la sección “Historial”, en caso de no haber operaciones, la tabla puede estar vacía pero renderizada correctamente | Funciona correctamente, al hacer click en "Historial" la aplicación oculta la pantalla de Inicio y muestra la pantalla de Historial sin errores |
| CP-03| CU-02  | Compra correcta de un activo con saldo suficiente (flujo normal) | Activo x, saldo inicial ≥ precio de x | 1) Estar en “Inicio” 2) Identificar un activo x con precio menor o igual al saldo disponible 3) Presionar el botón “Comprar” de x | Se descuenta el monto del precio del activo del saldo disponible, el activo x aparece en “Billetera” y se registra una nueva entrada de compra en “Historial”, se habilita “Vender”| Funciona correctamente, al hacer click en "Comprar" en el activo x, se descuenta el monto correctamente del saldo disponible y se agrega el activo a nuestra cuenta |
| CP-04| CU-02  | Acción “Comprar” sin efecto visible (flujo alternativo) | Activo x cualquiera | 1) Estar en “Inicio” 2) Presionar el botón “Comprar” de un activo x 3) Observar saldo, billetera e historial | Deben actualizarse saldo, billetera y el historial. Si no hay ningún cambio visible en ninguna sección se considera bug de acción no implementada | Se actualizan correctamente, no existe un caso en el que una de las dos secciones no se actualicen o se encuentren errores |
| CP-05| CU-02  | Botón “Comprar” no renderizado para un activo (excepción E2) | Activo que debería permitir compra | 1) Estar en “Inicio” 2) Revisar la lista de activos 3) Verificar que cada activo tenga su botón “Comprar” | Todos los activos listados deberían tener un botón “Comprar” visible y clickeable. Si falta en alguno, se reporta como error de renderizado | Todos los botones "Comprar" se renderizan correctamente, no hay un activo que se renderice sin un botón "Comprar" |
| CP-06| CU-02 | Compra con saldo insuficiente (datos inválidos) | Activo x con precio > saldo disponible | 1) Forzar un saldo disponible menor al precio de un activo x 2) Estar en “Inicio” 3) Presionar el botón “Comprar” de x| El sistema debería impedir la compra: no se descuenta saldo, no se agrega el activo a “Billetera” ni al “Historial”, y debería mostrarse algún tipo de mensaje o bloqueo lógico | El botón "Comprar" se desactiva y torna un color más "apagado" el cual demuestra visiblemente cómo el botón no se encuentra disponible. Se le elimina la funcionalidad al botón lo que hace que no se permita realizar la compra.|
| CP-07| CU-03 | Venta correcta de un activo (flujo normal) | Activo x previamente comprado y visible en “Billetera” | 1) Tener al menos un activo x en “Billetera” 2) Ir a la pantalla “Billetera” 3) Presionar el botón “Vender” que esté asociado a x| Se reduce la cantidad del activo x (o se elimina si llega a 0), el saldo disponible aumenta en el monto correspondiente y se registra la venta en el “Historial” | La venta se ejecuta correctamente, al seleccionar el botón "Vender" de un activo en nuestra Billetera, se vende correctamente y disminuye su cantidad en Billetera o se elimina de la tabla si solo había uno en Billetera |
| CP-08| CU-03 | Intento de venta con billetera vacía (flujo alternativo) | Billetera sin activos | 1) Dejar la billetera vacía (sin operaciones previas o vendiendo todo) 2) Ir a “Billetera” | No debería mostrarse ningún botón “Vender”, en caso de que haya un botón, no debe provocar cambios inconsistentes ni errores al presionarlo | Al encontrarse la Billetera vacía, no se renderiza ningun activo para vender, por lo tanto no se puede vender un activo con la Billetera vacía |
| CP-09| CU-03 | Botón “Vender” no renderizado para un activo elegible (excepción E2) | Billetera con activos comprados | 1) Comprar uno o más activos 2) Ir a “Billetera” 3) Verificar que para cada activo se muestre un botón “Vender” | Todo activo presente en “Billetera” debe tener disponible el botón “Vender”, en caso de faltar alguno, se considera bug de renderizado | Todos los activos pertenecientes a la Billetera se encuentran con su respectivo botón "Vender", el cual funciona correctamente |
| CP-10| CU-02/03 | Consistencia de datos después de varias compras y ventas + cambio de pantalla | Varias operaciones de compra y venta sobre distintos activos | 1) Realizar varias compras desde “Inicio” 2) Ver “Billetera” y “Historial” 3) Realizar ventas desde “Billetera” 4) Navegar entre “Inicio”, “Billetera” e “Historial” | El saldo, las cantidades en billetera e historial deben ser coherentes entre sí en todo momento | Funcionamiento correcto, todas las acciones Compra/Venta se registran correctamente en el historial |
| CP-11| CU-02/03 | Comportamiento al recargar la página después de operaciones | App con algunas compras/ventas realizadas | 1) Realizar una o más operaciones de compra/venta 2) Recargar la página 3) Volver a verificar “Inicio”, “Billetera” e “Historial” | Al recargar la página, la aplicación debe volver a su estado inicial. No debe conservar compras, ventas ni datos previos, ya que el sistema no implementa persistencia de datos | Al reiniciar la página el Sistema vuelve correctamente a sus valores iniciales sin ningún dato guardado |

---

## Sesiones de Prueba Exploratoria

### Misión: 

Validar que la apariencia de la aplicación sea responsive.

#### Entorno:
- SO: Windows 11.
- Dispositivo: Laptop.

#### Inicio/Fin

30/11/2025 20:45-21:03

#### Tester

Nicolás Silva

#### División de tareas

- Duración estimada: 25 minutos
- Diseño y ejecución de pruebas: 50%
- Reporte e investigación de defectos: 45%
- Armado de la sesión: 5%
- Misión/Oportunidad: 90/10

#### Archivo de datos

![imagen billetera responsive](./imagenes/billeteraResponsive.png)

![imagen inicio responsive](./imagenes/inicioResponsive.png)

#### Notas de pruebas

Se verificaron las 3 distintas secciones, desde inspeccionar elemento en Google Chrome, probando distintos tamaños de pantalla para corroborar que la aplicación se vea correctamente en dispositivos móviles.

#### Riesgos

Es posible que en caso de no cumplirse correctamente, la experiencia de usuarios móviles se vea claramente afectada, o por una cuestión visual, sean elegidas otras plataformas por usuarios que prefieran operar desde un celular.

#### Incidentes

Para celular, si bien la aplicación se entiende y se puede navegar, la experiencia no es óptima, ya que se nota que hay lugares donde el diseño no se adapta correctamente a pantallas pequeñas, dejando grandes espacios vacíos, o se reacomodan de forma extraña elementos del navbar.

#### Inconvenientes

Ninguno


### Misión: 

Validar que la billetera refleje correctamente los activos que se poseen.

#### Entorno:
- SO: Windows 11.
- Dispositivo: Laptop.

#### Inicio/Fin

30/11/2025 21:14-21:21

#### Tester

Nicolás Silva

#### División de tareas

- Duración estimada: 15 minutos
- Diseño y ejecución de pruebas: 50%
- Reporte e investigación de defectos: 40%
- Armado de la sesión: 10%
- Misión/Oportunidad: 80/20

#### Archivo de datos

![imagen bille1](./imagenes/bille1.png)

![imagen bille2](./imagenes/bille2.png)

#### Notas de pruebas

Compré algunos activos, verificando que se reflejen correctamente en la billetera, y luego vendí algunos, corroborando que los cambios se vean reflejados correctamente.

#### Riesgos

En caso de no funcionar correctamente, los usuarios podrían ver información errónea sobre sus activos, lo que podría llevar a decisiones financieras incorrectas o pérdida de confianza en la aplicación. Sería un error crítico.

#### Incidentes

Todo funciona correctamente, es verificable en las capturas que los activos comprados y vendidos se reflejan correctamente en la billetera.

#### Inconvenientes

Ninguno.


### Misión: 

Verificar que funcione correctamente la información de subida y bajada de precio en inicio.

#### Entorno:
- SO: Windows 11.
- Dispositivo: Laptop.

#### Inicio/Fin

30/11/2025 21:22-21:35

#### Tester

Nicolás Silva

#### División de tareas

- Duración estimada: 10 minutos
- Diseño y ejecución de pruebas: 35%
- Reporte e investigación de defectos: 60%
- Armado de la sesión: 5%
- Misión/Oportunidad: 10/90

#### Archivo de datos

![imagen benefPerInicio](./imagenes/benefPerInicio.png)

#### Notas de pruebas

Situado en inicio, esperando que los precios de los activos suban y bajen, para corroborar que la información se actualice correctamente, ví que no sucedía, entonces, compré y vendí algunos activos por si había algún problema con la actualización automática, pero tampoco funcionó.

#### Riesgos

En caso de no funcionar correctamente, el usuario no puede verificar el rendimiento de sus activos en tiempo real, lo que afecta la experiencia del usuario y la utilidad de la aplicación.

#### Incidentes

La información de subida y bajada en caso de mostrarse correctamente, refleja que los precios no han cambiado, lo cual no es realista. En el otro caso, directamente la información no se actualiza, permaneciendo estática. Ambos casos son problemáticos.

#### Inconvenientes

Es imposible verificar que funcione correctamente la actualización de precios, ya que en el entorno de pruebas no hay fluctuaciones reales en los precios de los activos.


### Misión: 

Verificar que el saldo se actualice correctamente tras comprar y vender activos.

#### Entorno:
- SO: Windows 11.
- Dispositivo: Laptop.

#### Inicio/Fin

30/11/2025 21:32-21:40

#### Tester

Nicolás Silva

#### División de tareas

- Duración estimada: 15 minutos
- Diseño y ejecución de pruebas: 60%
- Reporte e investigación de defectos: 35%
- Armado de la sesión: 5%
- Misión/Oportunidad: 95/5

#### Archivo de datos

![imagen bille](./imagenes/bille2.png)

![imagen historial](./imagenes/bille1.png)

#### Notas de pruebas

Decidí reutilizar las imágenes de la sesión anterior, ya que en esas capturas se puede ver claramente que el saldo se actualiza correctamente tras comprar y vender activos. Parto de $100000, compro 67450 + 3150x3 + 1000 y vendo 3150, quedando un saldo final de $25250, efectivamente reflejado en la billetera.

#### Riesgos

En caso de no funcionar correctamente, el usuario podría llegar a comprar activos sin tener saldo suficiente, o no poder comprar activos teniendo saldo disponible, lo que afectaría gravemente la experiencia del usuario y la confianza en la aplicación.

#### Incidentes

Ninguno.

#### Inconvenientes

Funciona correctamente. Nada que reportar.


### Misión: 

Validar que no hallan errores ortográficos en la aplicación.

#### Entorno:
- SO: Windows 11.
- Dispositivo: Laptop.

#### Inicio/Fin

30/11/2025 21:23 - 21:48

#### Tester

Manuela Campón

#### División de tareas

- Duración estimada: 25 minutos
- Diseño y ejecución de pruebas: 30%
- Reporte e investigación de defectos: 65%
- Armado de la sesión: 5%
- Misión/Oportunidad: 90/10

#### Archivo de datos

![imagen de error ortográfico](./imagenes/erroresOrtograficos.png)

#### Notas de pruebas

Se revisaron todas las secciones de la aplicación para identificar errores ortográficos, incluyendo títulos, botones, tablas, subtítulos y textos.
La revisión se basó en leer cada elemento de interfaz y comparar con las reglas ortográficas estándar del español.

#### Riesgos

La presencia de errores ortográficos puede afectar la percepción de profesionalismo y calidad del producto. En una aplicación financiera, esto puede disminuir la confianza del usuario en la plataforma.
Además, si existen muchas inconsistencias puede confundir al usuario, especialmente si está aprendiendo a navegar la aplicación por primera vez.

#### Incidentes

Se detectó que la palabra “Accion” aparece sin tilde en la seccón de Inicio reiteradas veces.
Forma correcta: “Acción”.

#### Inconvenientes

Ninguno




### Misión: 

Validar que el historial muestre correctamente las transacciones realizadas por el usuario (fecha, activo, tipo de operación y precio unitario).

#### Entorno:
- SO: Windows 11.
- Dispositivo: Laptop.

#### Inicio/Fin

30/11/2025 22:01 - 22:21

#### Tester

Manuela Campón

#### División de tareas

- Duración estimada: 20 minutos
- Diseño y ejecución de pruebas: 50%
- Reporte e investigación de defectos: 45%
- Armado de la sesión: 5%
- Misión/Oportunidad: 90/10

#### Archivo de datos

![imagen de historial de transacciones](./imagenes/historial.png)

#### Notas de pruebas

Se realizaron varias operaciones de compra desde la sección de inicio, utilizando distintos activos y precios, se procedió a vender algunas tanto desde inicio como desde la sección de Billetera.
Luego se accedió a la sección Historial para comprobar que cada operación quedara registrada con: fecha y hora, activo correcto, tipo de operación, precio unitario coherente con la operación realizada.
En los casos probados, el historial reflejó correctamente las transacciones ejecutadas por el usuario y se mostraron de forma descendente cronológicamente.
Se identificaron oportunidades de mejora, tales como:

- Incorporar filtros por tipo de operación y/o activo.

- Permitir ordenar por columnas (fecha, activo, tipo, precio).

#### Riesgos

Si el historial no registra o muestra correctamente las operaciones, el usuario puede perder trazabilidad de sus movimientos, tener errores al calcular ganancias/pérdidas y desconfiar de la plataforma.
A medida que aumente el número de operaciones, la falta de filtros u opciones de ordenamiento podría dificultar la consulta de movimientos pasados.

#### Incidentes

No se encontraron incidentes.

#### Inconvenientes

Ninguno.



### Misión: 

Verificar que funcione correctamente el indicador de porcentaje de ganancia/pérdida en cada inversión activa.

#### Entorno:
- SO: Windows 11.
- Dispositivo: Laptop.

#### Inicio/Fin

30/11/2025 22:55 - 23:10

#### Tester

Manuela Campón

#### División de tareas

- Duración estimada: 15 minutos
- Diseño y ejecución de pruebas: 50%
- Reporte e investigación de defectos: 45%
- Armado de la sesión: 5%
- Misión/Oportunidad: 90/10

#### Archivo de datos

![imagen de error de porcentaje de ganancias](./imagenes/billeteraGanancia.png)

#### Notas de pruebas

Se realizaron varias operaciones de Compra y Venta sobre distintos activos, con el objetivo de observar cómo se actualizaba el porcentaje de ganancia o pérdida asociado.
Tras ejecutar las operaciones, se revisó la Billetera, sección donde se encuentran los datos a evaluar.

En todos los casos, el porcentaje se mostró como 0%, independientemente del activo, del tipo de operación o del precio. Durante la sesión se observó además que el precio de los activos no varía, lo que sugiere que la lógica para calcular la variación y el porcentaje aún no fue implementada.

#### Riesgos

Mostrar siempre 0% puede inducir al usuario a creer que no tuvo ni ganancias ni pérdidas, incluso cuando el valor del activo cambie en versiones futuras.
Esto afecta la confianza en la plataforma y limita su utilidad para tomar decisiones, ya que el usuario no puede evaluar el rendimiento de sus operaciones directamente desde la aplicación.

#### Incidentes

El campo de porcentaje de ganancia/pérdida no refleja el resultado real de las operaciones y se mantiene fijo en 0% para todos los activos.

#### Inconvenientes

No se presentaron inconvenientes durante la ejecución de la sesión; la aplicación permitió realizar operaciones y acceder a las secciones necesarias sin problemas.

Oportunidad de mejora:
Agregar una lógica de actualización de precios y cálculo del porcentaje de ganancia/pérdida, ya que la ausencia de variación impide que la funcionalidad pueda evaluarse y limita el valor informativo para el usuario.



### Misión: 

Validar el correcto funcionamiento de la Compra y Venta de activos.

#### Entorno:
- SO: Windows 11.
- Dispositivo: Laptop.

#### Inicio/Fin

30/11/2025 21:42-22:05

#### Tester

Joaquín Ramírez

#### División de tareas

- Duración estimada: 23 minutos
- Diseño y ejecución de pruebas: 50% 
- Reporte e investigación de defectos: 40%
- Armado de la sesión: 10%
- Misión/Oportunidad: 80/20

#### Archivo de datos

![imagen inicio compra](./imagenes/activosDisp.png)

![imagen billetera venta](./imagenes/billetera.png)

![imagen billetera vacia](./imagenes/billeteraVacia.png)

#### Notas de pruebas

Comenzando con un saldo suficiente, se realiza la compra de diferentes activos hasta llegar a la situación en la que no hay un saldo suficiente, en esa situación se intenta realizar compras de distintas divisas. Se realiza la venta de los activos que se encuentran en la Billetera, hasta llegar a la situación que no haya activos en ella. 

#### Riesgos

Si esto no funcionara de manera correcta, podría existir la posibilidad de pérdida de dinero por una compra mal realizada, compras/ventas duplicadas, Billetera mostrando datos incorrectos, un Historial con datos incorrectos.

#### Incidentes

Realizar la compra/venta de un activo, solo pudiendo hacerlo de unidades, puede ser tedioso e incluso sacarle libertad al usuario. Por ejemplo en caso de querer invertir en bitcoin, el usuario está obligado a comprar 1 bitcoin completo, lo que puede ser un monto muy alto para muchos usuarios.

#### Inconvenientes

Al realizar la compra/venta de un activo, el sistema no permite comprar/vender mas de un activo por vez, lo que genera que se genere un proceso muy repetitivo e incomodo. Luego al comprar/vender un activo no hay un elemento que nos confirme explícitamente esa operacion realizada.


### Misión: 

Verificar cumplimiento de heurísticas de Nielsen.

#### Entorno:
- SO: Windows 11.
- Dispositivo: Laptop.

#### Inicio/Fin

30/11/2025 22:58 - 23:23

#### Tester

Joaquín Ramírez

#### División de tareas

- Duración estimada: 25 minutos
- Diseño y ejecución de pruebas: 50%
- Reporte e investigación de defectos: 30%
- Armado de la sesión: 20%
- Misión/Oportunidad: 70/30

#### Archivo de datos

No es posible adjuntar archivos de datos para esta sesión, siendo que se basa en cosas que faltan en la aplicación, las cuales no pueden ser capturadas en imágenes.

#### Notas de pruebas

Se evaluaron las pantallas "Inicio", "Billetera" e "Historial" aplicando las Heurísticas de Nielsen, incluyendo sus operaciones internas tales como comprar/vender, y cada actividad que se podria realizar para verificar su correcto funcionamiento.

#### Riesgos

En casos de no cumplir con los criterios básicos de usabilidad, el usuario podría experimentar situaciones como:
- Confusión respecto a si una compra/venta fue efectivamente registrada.
- Baja confianza en la plataforma debido a inconsistencias visuales o comportamentales.

#### Incidentes

- El sistema no mantiene a los usuarios informados sobre lo que sucede en la acción de compra/venta, no muestra mensajes de confirmación.
- El sistema no cumple el control y libertad del usuario, lo que significa que si compro un activo sin querer, el sistema carga automáticamente la compra sin tener posibilidad de cancelar la compra realizada por error.
- El sistema no contiene una sección de ayuda y documentación, por lo que podría ser difícil para el usuario comprender distintas funciones.

#### Inconvenientes

No se encuentran inconvenientes.

## Reporte de Issues

  ### Sumario de Issues

  - Total de Issues: 7
    - Tipo:
      - Bug: 1
      - Mejora (enhancement): 6
    - Severidad:
      - Alta: 0
      - Media: 3
      - Baja: 4
 
  ### Issues Reportados

  - No hay actualización de precios de los activos.
    - [Link al Issue](https://github.com/IngSoft-FIS-2025-2/proyecto-garcia-clavere-macchi/issues/1)
  
  - Mala gestión de la compra/venta de activos.
    - [Link al Issue](https://github.com/IngSoft-FIS-2025-2/proyecto-garcia-clavere-macchi/issues/3)

  - Falta de buen funcionamiento responsive.
    - [Link al Issue](https://github.com/IngSoft-FIS-2025-2/proyecto-garcia-clavere-macchi/issues/4)

  - Botón sin funcionalidad.
    - [Link al Issue](https://github.com/IngSoft-FIS-2025-2/proyecto-garcia-clavere-macchi/issues/5)

  - No hay información clara sobre el estado de la billetera.
    - [Link al Issue](https://github.com/IngSoft-FIS-2025-2/proyecto-garcia-clavere-macchi/issues/6)
  
  - Sin visibilidad del estado del sistema.
    - [Link al Issue](https://github.com/IngSoft-FIS-2025-2/proyecto-garcia-clavere-macchi/issues/7)

  - Falta de filtros. 
    - [Link al Issue](https://github.com/IngSoft-FIS-2025-2/proyecto-garcia-clavere-macchi/issues/8)
    
---

## Evaluación Global de Calidad

Globalmente, el software presenta un estado funcional básico y sin errores de funcionamiento, permitiendo la navegación entre secciones y la ejecución de operaciones fundamentales como la compra y venta de activos. Sin embargo, se identificaron varias áreas que requieren atención para mejorar la usabilidad y accesibilidad del sistema, las cuales son las áreas más débiles en este software.
Creemos que es una parte crucial en un broker financiero el hecho de que los precios de los activos se actualicen constantemente, ya que es un factor clave para la toma de decisiones de inversión. La ausencia de esta funcionalidad limita significativamente la utilidad del software para los usuarios que buscan gestionar sus inversiones de manera efectiva. A su vez, además de falta de opciones en cuanto a comprar activos (como operaciones corto, apalancamientos o comisiones), solo poder comprar activos en unidades completas puede ser una limitación importante. Por ejemplo, invertir en bitcoin, obliga al usuario a invertir de a $67540 (precio unitario), entonces un usuario no podría por ejemplo invertir $10000 en bitcoin, lo que reduce la flexibilidad y accesibilidad de la plataforma. O en el caso del VES/BOB, querer invertir $5000, implicaría hacer miles de clicks, lo cual es inviable. 


---
