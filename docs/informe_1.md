# Informe Académico 1

## Repositorio Git

Un **repositorio Git** es el espacio donde se almacenan los archivos de un proyecto junto con todo su historial de versiones.  
Su objetivo es permitir la gestión de cambios, facilitar el trabajo colaborativo entre múltiples desarrolladores y garantizar la trazabilidad del proceso de desarrollo, ya que cada modificación queda registrada y puede ser recuperada o revisada en cualquier momento.

Para este proyecto trabajamos con un repositorio remoto alojado en **GitHub**, el cual asegura un flujo de trabajo ordenado y colaborativo entre los integrantes del equipo.  
Repositorio: [proyecto-campon-ramirez-silva](https://github.com/IngSoft-FIS-2025-2/proyecto-campon-ramirez-silva.git)

### Repositorios locales y remotos

Cada integrante clonó el repositorio y mantuvo sincronización frecuente mediante `git pull` y `git push`.  
De esta forma se garantizó que los cambios estén versionados y se evitó pérdida de información.

### Aplicación de comandos Git

A continuación, se detallan los comandos de Git utilizados en el proyecto y cómo se aplicaron en las distintas fases del desarrollo:

#### Clonación del repositorio

Para comenzar a trabajar de manera local en el proyecto, cada miembro del equipo clonó el repositorio con el comando: "git clone https://github.com/IngSoft-FIS-2025-2/proyecto-campon-ramirez-silva.git"

#### Creación de ramas

Se crearon ramas alternativa para gestionar los cambios antes de fusionarlos con la rama principal:
"git checkout -b nombre-de-la-rama"

#### Realización de cambios locales

Luego de realizar cambios en los archivos, estos se guardaron en el staging area mediante: "git add ."

#### Confirmación de cambios (commit)

Una vez que los archivos estaban listos, se registraron en el historial con un mensaje descriptivo: "git commit -m "mensaje descriptivo del commit"
"

#### Sincronización con el repositorio remoto

Para mantener el código actualizado en el repositorio remoto y colaborar con otros integrantes, se utilizaron los siguientes comandos:

- Para obtener los últimos cambios desde el repositorio remoto: "git pull"
- Para enviar los cambios locales al repositorio remoto: "git push"

#### Integración de cambios (merge)

Cuando se finalizaban los cambios en una rama alternativa, estos se integraban en la rama principal.
Para eso primero nos moviamos a la rama principal (main) con "git checkout main" y por ultimo mergeabamos "git merge nombre-de-la-rama".

## Versionado

Utilizamos una rama **main** que contiene la versión estable y aprobada.

A su vez trabajamos con ramas personales de estudiantes, donde cada integrante del equipo tiene una rama propia. Nos permitió mantener aislados los cambios individuales, asegurando que cada uno pudo trabajar de forma autónoma y organizada. En resumen es un espacio donde el integrante desarrolla, prueba y documenta sus avances sin impactar directamente en la rama principal ni en la rama de otro integrante.

Las ramas fueron las siguientes:

- **Campon** : rama de uso personal de la estudiante Manuela Campón (282508)

- **Ramirez** : rama de uso personal del estudiante Joaquín Ramírez (274781)

- **Silva** : rama de uso personal del estudiante Nicolás Silva (332115)

Posteriormente, los avances realizados en estas ramas personales se revisan y, de ser aprobados, se integran a una rama **preMain** donde ocurre la integración del proyecto. Esta nueva rama nos permite agrupar y consolidar todos los aportes individuales, resolver posibles conflictos de código o contenido, y a su vez le sirve como filtro a la rama **main**, ya que evita que esta contenga errores, conflictos o código sin testear.

### Buenas prácticas de commits

Para mantener un historial de versiones claro, consistente y fácil de seguir, se establecieron las siguientes pautas de trabajo:

- **Mensajes claros y descriptivos**: cada commit debe explicar de forma breve y precisa los cambios realizados, evitando ambigüedades.

- **Evitar commitear directamente en `main`**: todos los cambios se realizan en ramas personales o de integración, y únicamente se fusionan a main tras revisión y aprobación del equipo.

- **Commits pequeños y frecuentes**: es preferible realizar varios commits acotados antes que acumular un gran número de cambios en uno solo. Esto facilita la detección de errores, mejora la trazabilidad y simplifica las revisiones.

- **Uso de prefijos según la convención _Conventional Commits_**:
  - `docs:` cambios en la documentación.
  - `feat:` incorporación de nuevas funcionalidades
  - `fix:` corrección de errores a nivel de código
  - `style:` ajustes de formato sin impacto funcional.
  - `refactor:` mejoras internas en el código sin alterar el comportamiento externo.

### Evolución del proyecto

Para registrar los cambios y evolucion del proyecto se registraron commits frecuentes documentando avances/cambios en la investigación, diseño del modelo y requerimientos. El historial de commits puede ser chequeado viendo la sección "Code" del repositorio de GitHub, arriba a la derecha del listado de archivos, filtrando, si es necesario, por usuarios y ramas.

### Referencia al README

El repositorio contiene un archivo **README.md**, en el cual se resume la información del proyecto y su estructura.  
En el archivo se detallan los objetivos y lineamientos del proyecto, la ubicación de la documentación (`docs/`), el código fuente (`src/`), así como la organización de las carpetas internas de dominio e interfaz.  
También se incluyen instrucciones relevantes para la entrega final, pautas del trabajo colaborativo y recursos adicionales como la letra del proyecto y la rúbrica de evaluación.

De esta manera, el **README.md** funciona como guía para los miembros del equipo, ya que permite comprender rápidamente el alcance del proyecto, como está organizado y donde encontrar cada recurso.

---

## Investigación

Para comprender el funcionamiento de los brokers y las necesidades de distintos perfiles de traders, se realizó una investigación previa. Se aplicaron cuatro técnicas principales: una **entrevista** a un usuario real de trading, **observación** directa de comportamientos en entornos reales, un análisis GUI (**ingeniería inversa**) de plataformas líderes y se crearon distintos **user persona** para identificar necesidades de distintos tipos de usuarios. Estos métodos permitieron obtener una base sólida para definir requisitos y funcionalidades clave.

### Entrevista

A fin de obtener información, tanto de cuestiones básicas acerca del trading, como la experiencia de un usuario, entrevistamos a un conocido, Christian Ciosek, quien inició en el mundo del trading a comienzos de este año.
Debido a que ya existía una buena relación con el entrevistado, la entrevista no fue tan estructurada para que sea más natural y fluido. A pesar de que no hubo un guión como tal, si teníamos puntos clave a averiguar como:

- Funcionamiento general de un broker.
- Encontrar una plataforma de referencia.
- Conocer la manera de iniciarse en el trading, métodos para informarse para alguien que empieza desde cero.
- Herramientas gráficas más importantes.
- Regulaciones legales.
- Su perfil como trader.

Previo a la información que obtuvimos, puede ser útil conocer algunos conceptos que serán manejados.

#### Glosario de conceptos adquiridos

- Activo: Recurso con valor económico que puede comprarse, venderse o generar ingresos, como acciones, bonos, divisas, criptomonedas o bienes físicos.
- Divisa: Moneda extranjera utilizada en el comercio internacional o en los mercados de cambio (forex), como el dólar, euro o yen.
- ETF (Exchange Traded Fund): Fondo de inversión que cotiza en bolsa y replica un índice, sector o activo.
- Fondo indexado: Fondo que busca replicar el comportamiento de un índice de mercado (ej. S&P 500), pero no se negocia en bolsa como un ETF.
- S&P 500: Índice bursátil de Estados Unidos que agrupa las 500 empresas más grandes por capitalización de mercado, usado como referencia del desempeño del mercado de acciones estadounidense.
- Corrección: Movimiento temporal en contra de la tendencia principal, generalmente una caída del 10-20% en un activo o mercado tras una subida prolongada.
- Operación: Compra o venta de un activo financiero en el mercado.
- Orden de mercado: Orden para comprar o vender de inmediato al mejor precio disponible.
- Capitalización de mercado: Valor total de una empresa en bolsa, calculado como precio de la acción × número de acciones en circulación.
- Apalancamiento: Uso de capital prestado para aumentar el tamaño de una inversión y su potencial ganancia o pérdida.
- Take Profit (TP): Orden que cierra automáticamente una operación cuando el precio alcanza un nivel de beneficio predeterminado.
- Stop Loss (SL): Orden que limita las pérdidas cerrando una operación cuando el precio llega a un nivel definido.
- Wallet: Billetera digital donde se almacenan y gestionan criptomonedas. Puede ser física (hardware) o virtual (software).
- Portfolio: Conjunto de activos financieros que posee un inversor.
- Corto (shorteo): Estrategia que consiste en vender un activo prestado esperando recomprarlo más barato y obtener beneficio con la caída de su precio.
- Diversificación: Estrategia de repartir inversiones en distintos activos para reducir riesgo.
- Broker: Intermediario que ejecuta órdenes de compra y venta de activos financieros en nombre de los inversores, a cambio de una comisión o spread.
- Spread: Diferencia entre el precio de compra (bid) y el precio de venta (ask) de un activo; representa el costo implícito de operar.
- Acción: Título que representa una fracción del capital de una empresa y otorga derechos económicos (dividendos) y políticos (voto en asambleas).
- Bono: Instrumento de deuda emitido por una empresa o gobierno, que promete pagar intereses periódicos y devolver el capital al vencimiento.
- Plazo fijo: Instrumento financiero en el que una persona deposita dinero en una entidad bancaria por un período determinado, a cambio de recibir un interés fijo al vencimiento.
- Margin Call: Aviso que hace el broker al trader cuando el capital disponible en una operación apalancada cae por debajo del margen mínimo requerido, indicando que debe agregar fondos o cerrar la posición para evitar liquidación automática.

#### Contenido

- Entrevistado

El entrevistado es un perfil de trader más de largo plazo, realiza operaciones en empresas grandes con bases sólidas o incluso en ETFs como S&P 500, que suelen mantener con bastante seguridad un aumento anual. Su preocupación es la incertidumbre acerca de lo que puede ser su jubilación en un futuro, basado en el contexto actual, y el poder generar bienes para principalmente tener una casa en un futuro no tan lejano. Considera que estas inversiones pueden ser algo mejor que un plazo fijo bancario, dando una rentabilidad de entre 7%-10% anual. No se basa tanto como otros perfiles en las gráficas como tal para intentar predecir si va a bajar o subir, sino más que nada en el contexto mundial que puede afectar en la bolsa, por ejemplo las guerras aumentando valores en empresas de defensa. El broker que usa es eToro y nos mostró más que nada funciones de ese broker. También señala que es difícil hacer predicciones, más aún teniendo en cuenta que hay corporaciones enteras que se dedican al trading y suelen anticiparse tomando ventaja. Desconocía acerca de regulaciones impositivas relacionadas al trading.

- Funcionalidades

Se puede simplemente adquirir un activo, esperando que el precio suba y obtener un beneficio, también es posible hacer corto y a su vez ambas pueden ser apalancadas, en ese caso se debe tener cuidado ya que la operación se cierra automáticamente ante cierto margin call(en eToro, 50%), por decisión del broker y también se cobra un interés diario, esto sucede en el corto también porque al igual que en apalancamiento el broker esta prestando un activo. Para cualquiera de las operaciones(tanto apertura como cierre) el broker hace una orden de mercado, que se hace efectiva instantáneamente en caso de que el mercado este abierto, en caso contrario se realiza apenas abra el mercado, al precio del instante en que se completa la orden, no el del momento que fue cerrada por el usuario. Por ejemplo el mercado de Nueva York(al que se vincula eToro) abre 9:30 a 16:00 hora del Este (ET), de lunes a viernes. El broker cobra comisiones de alrededor al 0,3% de lo invertido tanto en aperturas como cierres, esta comisión puede encarecerse un poco si se hacen con el mercado cerrado. Pueden configurarse take profit y stop loss automáticos.

Cada operación en curso realizada por el usuario, se guarda en su portfolio, el cual es una sección del broker. Además de cada operación tener información sobre precio y fecha de apertura, también la tiene sobre el beneficio/pérdida, tanto en dólares como en porcentaje. El portfolio guarda tu historial de órdenes, órdenes activas y el valor del conjunto de todas ellas, incluyendo dinero disponible, total invertido, beneficio y un gráfico para ver la evolución temporal de tu portfolio. También incluye una wallet, para criptomonedas.

Existe una sección descubrir que incluye la búsqueda de acciones, ETFs, divisas, smart portfolios y demás, siendo el núcleo del descubrimiento de distintos activos en los que invertir.

Al ver una empresa, ETF, criptomoneda o el activo que sea que quieras comprar, tiene su información gráfica(casi idéntica a TradingView), noticias relacionadas, e incluso información sobre que operaciones hicieron traders, evaluados con estrellas, y personas con información privilegiadas. Empresas incluyen información acerca de sus finanzas también. Alguna información de este estilo y otras funciones se desbloquean a partir de ciertas "metas", como directamente loguearse, o a partir de cierta cantidad de inversión. Dentro de los gráficos también se incluyen íconos que marcan donde el usuario abrió una operación.

Existe un sector que funciona como foro, que incluye noticias relacionadas a distintos activos y la posibilidad de compartir distintas opiniones, inversiones y demás a los usuarios.

Como secciones para principiantes destacó la opción de tener un portfolio virtual(dinero falso), idéntico en información al real, lo que permite realizar operaciones y ver como te hubiera ido, copiar portfolios de otros traders, e incluso tienen su propia academia. Otra función interesante son los smart portfolios que recopila distintos fondos en categorías, por ejemplo un smart portfolio sobre IA, que guarda distintas empresas relacionadas a la IA, si quisieras invertir en cierta industria, desconociendo en que activo en particular invertir.

#### Justificación

Esta entrevista fue particularmente útil como punto de partida, tanto en la obtención de requisitos y funcionalidades, como puramente de entrar en conocimiento en el área, ya que hasta el momento solo habíamos consultado por conceptos breves o visto algún video resumido.
Fue útil para comprender necesidades de usuario tanto principiantes como avanzados y para conocer como pueden ser distintos perfiles de traders.

La entrevista completa se encuentra disponible en el siguiente link: https://youtu.be/TO6ni6ebxn0

### Analisis de GUI (Ingenieria inversa):

A partir del análisis realizado mediante ingeniería inversa sobre diferentes plataformas de trading (eToro, Capex, Capital y Zenstox), se buscó identificar las principales funcionalidades que estos sistemas ofrecen a sus usuarios. El objetivo de este estudio fue reconocer patrones comunes en el diseño y la experiencia del usuario, asi como también detectar aquellas características diferenciales que cada plataforma utiliza como propuesta de valor para atraer y retener traders.

Este proceso permitió observar como los brokers consolidados en el mercado organizan su interfaz y servicios, que información priorizan mostrar al usuario, y cuales son los elementos mínimos indispensables para que la plataforma sea competitiva. Al mismo tiempo se evidenciaron funcionalidades complementarias que aportan un valor agregado, como la integración de noticias financieras, sistemas de alertas o secciones educativas.

#### Hallazgos clave por plataforma

- [eToro](https://www.etoro.com/es/)
  - Watchlist personalizada con mercados (acciones, indices, divisas, criptos).
  - Cada elemento incluye costo actual y variación porcentual.
  - Al seleccionar un activo: gráfico detallado, noticias asociadas y botones de compra/venta.
  - Portfolio con activos en posesión, valor actual, y variación desde la compra.
  - Seccion Discover con tendencias y noticias.
  - Wallet de criptomonedas, con cantidades y valor actualizado.
- [Capex](https://capex.com/lat)
  - Lista de monedas con estadísticas y posibilidad de ver varias gráficas simultáneamente.
  - Billetera con transferencias, retiros y métodos de pago vinculados.
  - Perfil de usuario, con configuraciones de seguridad y datos personales.
- [Capital](https://capital.com/es-int)
  - Funcionalidad "Operar", que integra cartera, mercados favoritos y mercados mas cotizados.
  - Métricas como precio de compra/venta, variación porcentual, máximos y mínimos.
  - Sección Descubrir, con mercados mas operados, mas volátiles y con mayores subidas/bajadas.
  - Noticias y academia de trading como soporte al aprendizaje.
  - Gráficos avanzados, cartera y calendario de eventos económicos.
- [Zenstox](https://es.zenstox.com)
  - Lista de símbolos personalizada, con datos de variación, precios de compra/venta.
  - Seccion "Mis operaciones", con historial y operaciones abiertas.
  - Calendario económico con noticias relevantes.
  - Alertas configurables por precio o tiempo.
  - Academia de formación sobre uso de la plataforma y trading básico.
  - Mi cuenta con fondos, extractos anuales y edición de perfil.

#### Justificacion de requisitos

El analisis comparativo evidencia que los brokers líderes comparten un núcleo funcional común que debería considerarse obligatorio en el diseño de una nueva plataforma:

- Listas de seguimiento (watchlist/símbolos) como eje central de la navegación.
- Cartera/portfolio con metricas de rendimiento en tiempo real.
- Gráficos interactivos integrados directamente en la acción de compra/venta.
- Noticias y calendarios económicos como apoyo en la toma de decisiones.
- Gestión de pagos y wallets para depósitos, retiros y almacenamiento de criptos.
- Perfil de usuario con seguridad avanzada para la protección de datos y autenticación.

Al mismo tiempo, se detectaron diferenciales competitivos que pueden guiar la estrategia de valor agregado:

- Alertas personalizables (Zenstox) para mayor control del usuario.
- Academias de trading (Capital, Zenstox) para fidelización y formación.
- Descubrimiento de mercados populares (eToro, Capital) para atraer a traders principiantes.
- Visualización múltiple de gráficas (Capex) para operadores más avanzados.

### Observación:

Esta técnica de elicitación fue realizada con el fin de identificar distintos tipos de personalidades en la utilización de un broker. A partir de la observación de un determinado grupo de traders, se define un perfil que es el que se dedica a un trading en un ambiente a corto plazo, se les conoce comúnmente como "scalper".

Este tipo de operador realiza compra y venta de divisas/acciones durante el horario que el mercado se encuentra abierto. Las operaciones compra/venta se encuentran en un rango de segundos a horas, sin mantener posiciones a largo plazo. El objetivo es aprovechar las "micro-fluctuaciones" del mercado, acumulando pequeños beneficios que, en conjunto, generan una ganancia significativa.

La práctica del scalping genera necesidades específicas:

- Actualización constante de la información en plazos muy cortos.
- Ejecución inmediata de órdenes de compra/venta, sin demoras.
- Soporte de gran volumen de transacciones en lapsos reducidos.
- Baja latencia en la comunicación con el mercado.
- Herramientas de análisis en tiempo real.
- Seguridad y tolerancia a fallos.

#### Hallazgos clave

- La latencia mínima es el factor crítico para el scalper.
- El volumen de operaciones simultáneas requiere escalabilidad en el sístema.
- Los datos en tiempo real (precios, ordenes, gráficos) son indispensables.
- La ejecución rapida y confiable impacta directamente en la rentabilidad.
- El sístema debe integrar medidas de seguridad y control de riesgos para manejar la alta frecuencia de operaciones.

### User Persona

A partir de la información obtenida en la entrevista, usando métodos de investigación e incluso pensando en nuestras propias preocupaciones, logramos identificar ciertos estándares de usuarios, con sus objetivos y preocupaciones.

- Juan Pérez

Es un perfil más similar al entrevistado, un trader conocedor del tema, que toma pocos riesgos y busca el largo plazo.

![User juan](./imagenes/juan.png)

- Martín Ruiz

Este perfil se relaciona a la información obtenida en el método de observación, un scalper que busca operaciones rápidas.

![User martin](./imagenes/martin.png)

- Sofía Peña

Es un perfil más que nada de alguien interesado en el trading, pero que no sabe mucho acerca del tema y desea empezar e informarse.

![User sofía](./imagenes/sofi.png)

---

## RF & RNF (Requisitos Funcionales y No Funcionales)

Cada requisito del sistema (funcional o no funcional) cuenta con un nivel de prioridad que determina su grado de importancia dentro del desarrollo. Este método permite establecer el orden que deben implementarse los requisitos, garantizando que los elementos más críticos se aborden en etapas iniciales del proyecto.

Se define una escala cualitativa de tres niveles:

- **Alta**: Requisitos esenciales para el funcionamiento del sistema. Su implementacion es obligatoria y prioritaria, ya que sin ellos el sistema no cumpliría sus objetivos fundamentales.
- **Media**: Requisitos importantes, pero no críticos. Contribuyen al correcto desempeño y usabilidad del sistema, aunque pueden implementarse en fases posteriores sin comprometer la operatividad general.
- **Baja**: Requisitos complementarios o deseables. No son indispensables para el funcionamiento principal del sistema, pero aportan mejoras en la experiencia del usuario o en aspectos estéticos y de optimizacion

### Requisitos Funcionales

|  **ID**  | **Título**                     | **Descripción**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **Prioridad** | **Actor** |
| :------: | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| **RF1**  | **Watchlist**                  | El usuario debe poder crear y personalizar una lista de activos de interés. Cada activo indica su precio actual, variación porcentual, y al seleccionarlo se abre su gráfico, noticias relacionadas y opciones de compra/venta.                                                                                                                                                                                                                                                                                                                                                 | Alta          | Usuario   |
| **RF2**  | **Portfolio**                  | El sistema debe tener una seccíon portfolio donde se muestren los activos en posesión del usuario con su valor actual, variación respecto al precio de compra, saldo invertido y rendimiento acumulado total y por activo. A su vez debe calcular automáticamente el beneficio neto.                                                                                                                                                                                                                                                                                            | Alta          | Sistema   |
| **RF3**  | **Ejecución de operaciones**   | El sistema debe permitir realizar operaciones con activos en tiempo real (compra, venta o posiciones cortas), incluyendo el uso de apalancamiento cuando corresponda. Las operaciones ejecutadas generarán transacciones asociadas al portfolio del usuario.                                                                                                                                                                                                                                                                                                                    | Alta          | Usuario   |
| **RF4**  | **Perfil de usuario**          | El usuario debe poder registrar y editar sus datos personales(nombre completo, correo electrónico, número de documento, fecha de nacimiento y pais de residencia), así como sus preferencias de idioma, opciones de visualización y seguridad.                                                                                                                                                                                                                                                                                                                                  | Alta          | Usuario   |
| **RF5**  | **Wallet y gestión de pagos**  | El sistema debe permitir realizar depósitos, retiros y mostrar saldos en monedas y criptomonedas. Además, el usuario debe poder administrar métodos de pago vinculados (tarjetas, wallets).                                                                                                                                                                                                                                                                                                                                                                                     | Alta          | Usuario   |
| **RF6**  | **Gráficos interactivos**      | El sistema debe integrar para cada activo una gráfica en tiempo real que muestre la evolución de su precio, incluyendo información de apertura, cierre, máximos y mínimos (velas japonesas), así como indicadores técnicos básicos (EMA, RSI, MACD). Permitirá ajustar periodos de visualización y mostrar el valor del punto seleccionado.                                                                                                                                                                                                                                     | Media         | Sistema   |
| **RF7**  | **Noticias**                   | El sistema deberá contar con una sección de noticias que muestre información financiera y eventos económicos relevantes. Esta sección debe actualizarse de forma periódica y permitir al usuario mantenerse informado sobre factores que puedan impactar en los mercados y en sus inversiones.                                                                                                                                                                                                                                                                                  | Media         | Sistema   |
| **RF8**  | **Alertas configurables**      | El sistema debe permitir al usuario definir alertas que se activen al cumplirse una condición específica (como alcanzar cierto precio o variación porcentual). Cuando la condición se cumpla, se mostrará una notificación en pantalla, y opcionalmente podrá enviarse un correo electrónico al usuario.                                                                                                                                                                                                                                                                        | Baja          | Usuario   |
| **RF9**  | **Academia de formación**      | El sistema debe ofrecer materiales educativos y recursos didácticos sobre trading, análisis técnico y gestión del riesgo, incluyendo videos, guías y evaluaciones breves.                                                                                                                                                                                                                                                                                                                                                                                                       | Baja          | Usuario   |
| **RF10** | **Portfolio virtual**          | El sistema debe ofrecer una sección portfolio virtual que permita a los usuarios operar en un entorno simulado, utilizando un saldo virtual sin riesgo de pérdida real. En este modo, las órdenes, transacciones y movimientos se registrarán de igual manera que en el portfolio real, pero sin afectar fondos reales ni interactuar con medios de pago.                                                                                                                                                                                                                       | Alta          | Sistema   |
| **RF11** | **Take profit y stop-loss**    | El sistema debe permitir que el usuario configure, para cada orden de compra o venta, un nivel de Take Profit y/o Stop-Loss. Estas configuraciones deben ejecutarse automáticamente cuando el precio del activo alcance el valor definido, cerrando la operación de forma inmediata para asegurar la ganancia o limitar la pérdida.                                                                                                                                                                                                                                             | Media         | Usuario   |
| **RF12** | **Foro**                       | El sistema debe ofrecer una sección "Foro", donde cualquier usuario pueda crear nuevos temas o acceder a foros existentes. Este espacio debe permitir el intercambio de información, opiniones y experiencias entre usuarios, con la posibilidad de publicar mensajes y responder a otros.                                                                                                                                                                                                                                                                                      | Media         | Usuario   |
| **RF13** | **Apertura/cierre de mercado** | Al abrir un gráfico el sistema debe desplegar un campo que indique la próxima apertura o cierre del mercado, a su vez debe mostrar su estado actual (abierto o cerrado).                                                                                                                                                                                                                                                                                                                                                                                                        | Baja          | Sistema   |
| **RF14** | **Descubrir**                  | El sistema debe ofrecer una sección "Descubrir" que permita al usuario explorar y buscar los diferentes activos registrados en el broker (acciones, criptomonedas, ETFs, bonos, entre otros). Debe incluir opciones de filtrado por categoría, nombre y nivel de riesgo, asi como herramientas de búsqueda avanzada. En esta sección, el usuario debe poder acceder a información detallada de cada activo (como gráficos de rendimiento, precio histórico, volumen y capitalización) y tener la posibilidad de realizar operaciones de compra y venta directamente desde allí. | Alta          | Usuario   |

### Requisitos No Funcionales

|  **ID**  | **Título**                                | **Descripción**                                                                                                                                                                                                                                                                                                                                                 | **Prioridad** |
| :------: | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| **RNF1** | **Velocidad de respuesta en operaciones** | El sistema debe ejecutar compras y ventas en menos de 100ms, permitiendo al usuario operar sin retrasos perceptibles.                                                                                                                                                                                                                                           | Alta          |
| **RNF2** | **Alta disponibilidad de servicio**       | El sistema tiene que estar disponible al menos el 99% del tiempo, sin caídas que afecten a los usuarios. Para lograrlo debe contar con copias de seguridad, sistemas de respaldo y mecanismos de recuperación automática en caso de fallos o interrupciones.                                                                                                    | Alta          |
| **RNF3** | **Protección de información**             | Los datos sensibles deben almacenarse y transmitirse de forma segura mediante cifrado fuerte (como AES-256 para los datos y TLS 1.3 en las conexiones), autenticación de dos factores y control de accesos.                                                                                                                                                     | Alta          |
| **RNF4** | **Escalabilidad de la plataforma**        | El sistema debe poder adaptarse al aumento progresivo de usuarios y volumen de transacciones, manteniendo un rendimiento óptimo sin necesidad de rediseños mayores. Debe soportar al menos 10.000 usuarios concurrentes y procesar hasta 50.000 operaciones por minuto, con tiempos de respuesta inferiores a 2 segundos en las operaciones críticas.           | Alta          |
| **RNF5** | **Cumplimiento normativo**                | El sistema debe ajustarse a regulaciones financieras vigentes (KYC, AML).                                                                                                                                                                                                                                                                                       | Alta          |
| **RNF6** | **Actualización en tiempo real**          | El sistema debe garantizar la actualización rápida y continua de precios, valores de mercado y datos de operaciones, con una latencia máxima de 1 segundo entre los cambios del mercado y su visualización en la interfaz del usuario.                                                                                                                          | Alta          |
| **RNF7** | **Facilidad de uso**                      | La interfaz debe permitir que un usuario sin experiencia previa pueda comprar, vender o consultar su cartera en un máximo de tres clics o pantallas, desde la pantalla principal. Además, las funciones principales deben estar identificadas con iconos y etiquetas claras, y el flujo de navegación debe completarse sin necesidad de tutoriales adicionales. | Media         |
| **RNF8** | **Compatibilidad tecnológica**            | La aplicación debe ejecutarse correctamente en los navegadores web y contar con versiones móviles nativas para iOS (desde iOS 16) y Android (desde Android 13), garantizando el mismo nivel de funcionalidad y rendimiento en todas las plataformas.                                                                                                            | Media         |
| **RNF9** | **Usabilidad y experiencia de usuario**   | La interfaz deberá diseñarse siguiendo los principios de diseño centrado en el usuario establecidos en la norma **ISO 9241-210** y las **10 heurísticas de Jakob Nielsen**, asegurando visibilidad del estado del sistema (feedback claro en operaciones), consistencia, prevención de errores, facilidad de aprendizaje y eficiencia de uso.                   | Alta          |

---

## User Stories & Use Cases

### User Stories

Las user stories describen las necesidades y expectativas de los usuarios en un lenguaje simple y centrado en el valor que aporta cada funcionalidad. Su objetivo es facilitar la comprensión del sistema desde la perspectiva del usuario, priorizando las características más relevantes para la experiencia de uso.

Para priorizarlas se utilizará el mismo método que para los requerimientos: baja, media o alta.

#### Listado

**ID:** #1

**Título**: Watchlist de activos

**Como** usuario

**Quiero** poder crear y personalizar una lista de activos de interés,

**Para** seguir fácilmente la evolución de sus precios y acceder rápidamente a información relevante y opciones de operación.

**Criterios de aceptación:**

- El usuario puede agregar o eliminar activos de su watchlist.
- Cada activo muestra precio actual y variación porcentual en tiempo real.
- Al seleccionar un activo, se despliega:
  - Su gráfico de cotización.
  - Noticias relacionadas.
  - Opciones de compra y venta.

**Prioridad** alta.

**ID:** #2

**Título**: Gestión de wallet y métodos de pago

**Como** usuario

**Quiero** poder agregar saldo o extraer dinero desde mi wallet o tarjetas vinculadas,

**Para** administrar mis fondos y operar en monedas y criptomonedas desde un mismo lugar.

**Criterios de aceptación:**

- El usuario puede ver su saldo disponible en monedas y criptomonedas.
- El usuario puede agregar saldo desde una tarjeta o wallet externa.
- El usuario puede extraer dinero hacia una tarjeta o wallet vinculada.
- Cada operación debe mostrar un mensaje de confirmación o error según el resultado.
- Los saldos deben actualizarse automáticamente después de cada operación.
- Los métodos de pago deben validarse antes de ejecutar una transacción.

**Prioridad** alta.

**ID:** #3

**Título**: Alertas

**Como** usuario

**Quiero** poder definir alertas basadas en condiciones específicas de precios o variaciones,

**Para** recibir notificaciones cuando se cumplan y poder reaccionar a tiempo ante los movimientos del mercado.

**Criterios de aceptación:**

- El usuario puede crear, editar y eliminar alertas desde cada activo.
- Cada alerta permite definir una condición (por ejemplo: “si el precio supera 100” o “si baja más del 5%”).
- Al cumplirse la condición, el sistema debe mostrar una notificación en pantalla.
- Todas las notificaciones deben mostrar claramente el activo y la condición cumplida.

**Prioridad** baja.

**ID:** #4

**Título**: Sección de noticias

**Como** usuario

**Quiero** acceder a una sección de noticias financieras y económicas actualizadas,

**Para** mantenerme informado sobre eventos y factores que puedan afectar los mercados y mis inversiones.

**Criterios de aceptación:**

- El sistema debe mostrar una sección exclusiva de noticias dentro de la plataforma.
- Se debe poder acceder a la sección desde la página principal.
- Las noticias deben incluir título, fuente, fecha y una descripción.
- Las noticias deben ordenarse cronológicamente, mostrando primero las más recientes.

**Prioridad** media.

**ID:** #5

**Título**: Sección de academia

**Como** usuario

**Quiero** acceder a una sección educativa con contenidos sobre trading, análisis técnico y gestión del riesgo,

**Para** mejorar mis conocimientos y tomar mejores decisiones de inversión.

**Criterios de aceptación:**

- El sistema debe incluir una sección de academia o formación accesible desde el menú principal.
- La sección debe ofrecer videos y guías organizadas por tema o nivel.

**Prioridad** baja.

**ID:** #6

**Título**: Sección de foro

**Como** usuario

**Quiero** poder crear y participar en foros existentes,

**Para** intercambiar información, opiniones y experiencias con otros usuarios.

**Criterios de aceptación:**

- El sistema debe incluir una sección de foro accesible desde el menú principal.
- El usuario puede crear nuevos temas con un título y un contenido inicial.
- El usuario puede responder a temas existentes y publicar mensajes.
- Los mensajes deben mostrar el autor, fecha y hora de publicación.

**Prioridad** media.

### Use Cases

Los casos de uso describen las interacciones entre los usuarios y el sistema, especificando como se ejecutan las distintas funcionalidades para alcanzar un objetivo determinado. Permiten comprender de forma clara el comportamiento del sistema desde la perspectiva del usuario y sirven como base para el diseño, desarrollo y validación de los requisitos funcionales.

#### Use Case #1

**Identificador:** UC-Portfolio.

**Nombre:** Visualizar portfolio.

**Descripción:** El usuario desea acceder a su portfolio para consultar la lista de activos comprados y, en todo momento, ver un resumen con saldo disponible, total invertido y beneficio/pérdida, permitiéndole evaluar el valor total de su portfolio y tomar decisiones de inversión.

**Actores:**

- Usuario.

**Precondiciones:**

- El usuario debe estar registrado y con la sesión iniciada.
- Debe tener al menos un activo comprado en su portfolio.

**Post condiciones:**

- El sistema muestra la lista completa de activos comprados con sus datos correspondientes.
- El resumen financiero (Saldo disponible + Total invertido + Beneficio/Pérdida = Valor del portfolio) se mantiene visible y actualizado.

**Secuencia normal**
| # | Acción (actor) | Reacción (sistema) |
| - | ------------------------------ | ------------------------------ |
| 1 | Accede a la sección “Portfolio” | Muestra la lista de activos comprados por el usuario |
| 2 | Visualiza cada activo | Muestra precio actual, cantidad comprada, valor total del activo, variación respecto al precio de compra(en cantidad y porcentual) y da opción de cerrar operación |
| 3 | Observa el resumen financiero en la parte inferior | Calcula y muestra: Saldo disponible, Total invertido, Beneficio/Pérdida y Valor total del portfolio |
| 4 | Interactúa con un activo específico | Permite ver gráfico de precios, información básica del activo(identificador, foto y nombre) y da opción de operar |

**Secuencia alternativa**
| # | Acción (actor) | Reacción (sistema) |
| - | ------------------------------ | ------------------------------ |
| | 2.1 Si no hay activos comprados | 2.2 Muestra mensaje "No tenés activos comprados" y sugiere hipervínculo a sección "Descubrir" |

<!-- Aquí vincular con el boceto de UI asociado a este caso de uso -->

![Portfolio](./imagenes/Portfolio.png)

#### Use Case #2

**Identificador:** UC-Operaciones.

**Nombre:** Ejecución de operaciones.

**Descripción:** El usuario puede comprar, vender o abrir posiciones cortas sobre activos en tiempo real. Durante la operación puede establecer parámetros de control como take profit y stop loss para gestionar el riesgo. Las operaciones confirmadas generan transacciones registradas en el portfolio del usuario.

**Actores:**

- Usuario.
- Sistema.

**Precondiciones:**

- El usuario tiene cuenta activa y saldo suficiente.
- El activo seleccionado está disponible para operar.

**Post condiciones:**

- La operación queda registrada en el Portfolio del usuario.

**Secuencia normal**
| # | Acción (actor) | Reacción (sistema) |
| - | ------------------------------ | ------------------------------ |
| 1 | El usuario selecciona un activo desde la watchlist o en descubrir | El sistema muestra la pantalla de operación con información actualizada del activo |
| 2 | El usuario elige el tipo de operación (compra, o short) | El sistema habilita los campos correspondientes |
| 3 | El usuario define el monto o cantidad a operar, y opcionalmente ajusta apalancamiento y opcionalmente take profit y stop-loss | El sistema muestra el valor estimado de la operación con comisión incluida|
| 4 | El usuario confirma la operación | El sistema envía la orden al servidor de ejecución |
| 5 | La operación se ejecuta exitosamente | El sistema actualiza el portfolio, el saldo disponible y muestra un mensaje de confirmación |

**Secuencia alternativa**
| # | Acción (actor) | Reacción (sistema) |
| - | ------------------------------ | ------------------------------ |
| | 3.1 Si el usuario no tiene saldo suficiente | El sistema muestra un mensaje de error y no permite continuar la operación. |

<!-- Aquí vincular con el boceto de UI asociado a este caso de uso -->

![Operaciones](./imagenes/Operaciones.png)

#### Use Case #3

**Identificador:** UC-Mercado.

**Nombre:** Visualizar estado de mercado.

**Descripción:** El usuario puede ver el estado actual del mercado (abierto o cerrado) y el horario estimado de la próxima apertura o cierre. Esta información se muestra automáticamente al acceder a un gráfico de un activo

**Actores:**

- Usuario.
- Sistema.

**Precondiciones:**

- El sistema cuenta con la hora y zona horaria del mercado correspondiente.
- El usuario accede al gráfico de un activo disponible para operar.

**Post condiciones:**

- El sistema actualiza el estado del mercado en función de la hora actual.
- Se muestra información visible y clara sobre el próximo evento (apertura o cierre).

**Secuencia normal**
| # | Acción (actor) | Reacción (sistema) |
| - | ------------------------------ | ------------------------------ |
| 1 | El usuario abre el gráfico de un activo | El sistema detecta que el mercado está abierto |
| 2 | - | El sistema muestra un indicador visual de que el mercado está abierto |
| 3 | - | El sistema muestra el horario del próximo cierre del mercado |

**Secuencia alternativa**
| # | Acción (actor) | Reacción (sistema) |
| - | ------------------------------ | ------------------------------ |
| | 2.1 Si el mercado está cerrado | El sistema muestra un indicador de que el mercado está cerrado y el horario de la próxima apertura |

<!-- Aquí vincular con el boceto de UI asociado a este caso de uso -->

![Mercado](./imagenes/Mercado.png)

#### Use Case #4

**Identificador:** UC-Descubrir.

**Nombre:** Descubrir activos.

**Descripción:** El usuario accede a la sección “Descubrir”, donde puede explorar todos los activos disponibles en el broker. Puede filtrar por categoría o buscar por nombre. Desde esta vista puede acceder a la información detallada de cada activo (precio, gráfico, datos clave) y, si lo desea, ejecutar una operación directamente.

**Actores:**

- Usuario.
- Sistema.

**Precondiciones:**

- El usuario tiene una cuenta activa.
- El sistema cuenta con la información actualizada de los activos disponibles.

**Post condiciones:**

- El usuario puede visualizar los resultados filtrados o buscados.
- El usuario puede acceder al detalle de un activo y, opcionalmente, operar con él.

**Secuencia normal**
| # | Acción (actor) | Reacción (sistema) |
| - | ------------------------------ | ------------------------------ |
| 1 | El usuario accede a la sección “Descubrir” desde el menú principal | El sistema muestra una lista de activos disponibles |
| 2 | El usuario puede desplazarse por la lista o usar el campo de búsqueda | El sistema filtra y muestra los resultados coincidentes |
| 3 | El usuario selecciona un activo | El sistema muestra su pantalla de detalle con: gráfico, datos clave y variación de precio |

**Secuencia alternativa**
| # | Acción (actor) | Reacción (sistema) |
| - | ------------------------------ | ------------------------------ |
| | 2.1 Si no existen resultados para la búsqueda | El sistema muestra un mensaje “No se encontraron activos coincidentes.” |

<!-- Aquí vincular con el boceto de UI asociado a este caso de uso -->

![Descubrir](./imagenes/Descubrir.png)

---

## Modelo de Dominio

Se realizó un modelado del MER, para definir los principales conceptos y como queremos que se relacionen entre ellos.

![MER](./imagenes/oblFis2025.drawio.png)

### Restricciones no estructurales

1. En Usuario.fechaNac, la fecha debe ser al menos 18 años anterior a la fecha actual.
2. En MedioDePago.Tarjeta.fechaVenc, la fecha no debe ser anterior a la fecha actual.
3. Dom(Transaccion.tipo) = {"Deposito", "Retiro"}.
4. Un retiro debe verificar que la cantidad no sea mayor al saldoNoInvertido.
5. Un depósito se realiza si el medio de pago lo autoriza.
6. En Portfolio saldoNoInvertido, refiere al dinero guardado que no está dentro de una operación activa(depositado desde medio de pago o proveniente de la venta de un activo).
7. En Portfolio saldoInvertido, refiere al dinero que se invirtió en operaciones activas.
8. En Portfolio beneficio, refiere a la diferencia entre lo invertido y lo que vale a fecha actual las operaciones activas.
9. En Portfolio saldoTotal es saldoNoInvertido + saldoInvertido + beneficio.
10. En Operacion.fechaEjecucion, será la primera fecha disponible con el mercado abierto, desde la fecha de su orden vinculada.
11. Dom(Orden.apalancamiento) = {"x1,x2,x3,x5"}, siendo 1 una operación sin apalancamiento.
12. En Orden, comision es 0.003\*costoPreOp.
13. En Operacion.cantComprada, es cuanto del activo fue comprado en base al costoPreOp de su orden vinculada y al precio a fechaEjecucion del activo vinculado.
14. Orden.costoPreOp no puede superar a Portfolio.saldoNoInvertido.

### Entidades

- Foro: Es creado por usuarios para usuarios. Permite compartir ideas de inversión o lo que sea.
- Usuario: Incluye al usuario y su cuenta. Contiene su información necesaria para operar.
- Portfolio: Guarda el saldo no invertido y las operaciones activas(saldo invertido), calcula beneficio y saldo total.
- Medio de pago: Puede ser una tarjeta o una wallet(crypto) permite depositar o retirar fondos del portfolio.
- Transacción: Es el retiro o depósito, desde o hacia el portfolio realizado mediante un medio de pago.
- Orden: Es la compra de activos que realiza el usuario con saldo de su portfolio.
- Operacion: Es la operación que se genera a partir de una orden apenas se efectúe. Guarda cuanto de cierto activo se posee.
- Activo: Es el activo con el que se puede operar, se categoriza según su tipo.
- RegistroPrecio: Es un registro puntual del precio de compra y el precio de venta de un activo.
- Grafica: Agrupa todos los registros en un gráfico.
- Noticia: Contiene información que pueda ser relevante en cuanto a la influencia sobre el precio de uno o varios activos.

### Relaciones:

- Usuario - crea - Foro

Un usuario puede crear varios foros.

- Usuario - pertenece - Foro

Un usuario puede pertenecer a varios foros y un foro puede tener varios usuarios.

- Usuario - registra - MedioDePago

Un usuario puede registrar varios medios de pago.

- Usuario - tiene - Portfolio

Un usuario tiene un único portfolio.

- MedioDePago - realiza - Transacción

Un usuario a partir de un medio de pago puede realizar varias transacciones (depósito o retiro).

- Portfolio - registra - Transacción

Un portfolio registra las transacciones realizadas. Se le resta o suma saldoNoInvertido

- Portfolio - guarda - Operación

El portfolio guarda las operaciones ejecutadas.

- Portfolio - emite - Orden

El portfolio emite órdenes de compra o venta.

- Orden - genera - Operación

Una orden genera una operación en el momento apenas el mercado esté abierto y el sistema lo permita.

- Orden - refiereA - Activo

Cada orden refiere a un activo específico.

- Activo - informaSobre - Noticia

Una noticia tiene información relacionada (directa o indirectamente) a un activo o más de uno.

- Grafica - muestra - registroPrecio

Una gráfica muestra los registros de precios de un activo particular organizados.

---

## Verificación y Validación

### Verificación de todos los requisitos

- Verificación mediante checklist en base a las siguientes características deseables para cada requisito:

1. No ambigüo: Tiene una única interpretación.
2. Correcto: Cae dentro del espacio del producto.
3. Completo: Describe toda la información necesaria para entender, implementar y verificar lo que se pide.
4. Consistente: No contradice a otro requerimiento.
5. Factible: Puede llevarse a cabo.
6. Verificable: es posible determinar sin ambigüedad, a través de un proceso finito si la implementación lo satisface.

| **Requisito**                                  | **No ambigüo** | **Correcto** | **Completo** | **Consistente** | **Factible** | **Verificable** |
| ---------------------------------------------- | -------------- | ------------ | ------------ | --------------- | ------------ | --------------- |
| **RF1-Watchlist**                              | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF2-Portfolio**                              | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF3-Ejecución de operaciones**               | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF4-Perfil de usuario**                      | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF5-Wallet y gestión de pagos**              | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF6-Gráficos interactivos**                  | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF7-Noticias**                               | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF8-Alertas configurables**                  | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF9-Academia de formación**                  | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF10-Portfolio virtual**                     | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF11-Take profit y stop-loss**               | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF12-Foro**                                  | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF13-Apertura/cierre de mercado**            | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RF14-Descubrir**                             | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RNF1-Velocidad de respuesta en operaciones** | Sí             | Sí           | Sí           | Sí              | No           | Sí              |
| **RNF2-Alta disponibilidad de servicio**       | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RNF3-Protección de información**             | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RNF4-Escalabilidad de la plataforma**        | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RNF5-Cumplimiento normativo**                | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RNF6-Actualización en tiempo real**          | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RNF7-Facilidad de uso**                      | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RNF8-Compatibilidad tecnológica**            | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |
| **RNF9-Usabilidad y experiencia de usuario**   | Sí             | Sí           | Sí           | Sí              | Sí           | Sí              |

- **Resultados de latencia:**
  Inicialmente se estableció un objetivo de 100ms de tiempo de respuesta para las operaciones, pero dicho valor es demasiado exigente para el tipo de aplicación propuesta. Decidimos que una latencia promedio de 500ms resulta mas realista y a su vez sigue permitiendole al usuario una experiencia fluida sin afectar el rendimiento del sistema.

- **Conclusión general de los requisitos:**
  El resto de los requisitos, tanto funcionales como no funcionales, cumplieron con los criterios de calidad establecidos (no ambiguos, correctos, completos, consistentes, factibles y verificables). Esto confirma que el diseño del sistema es viable para su implementación.

### Verificación de User Stories

- Verificación mediante checklist de criterios INVEST

1. ¿La historia es Independiente?

   No depende de otras historias.

2. ¿La historia es Negociable?

   Permite el diálogo y la discusión entre los miembros del equipo y los stakeholders sobre cómo se implementará la funcionalidad

3. ¿La historia es Valiosa ?

   Proporciona valor al usuario final o al negocio.

4. ¿La historia es Estimable?

   Es lo suficientemente clara y detallada para que el equipo pueda estimar el esfuerzo necesario para su implementación.

5. ¿La historia es Small (Pequeña)?

   Es lo suficientemente atómicas para ser completada en un solo ciclo de trabajo

6. ¿La historia es Testeable?

   Permite la creación de criterios de aceptación que se puedan verificar para asegurar que la funcionalidad cumple con los requisitos establecidos.

   #### Checklist

| US  | 1   | 2   | 3   | 4   | 5   | 6   |
| --- | --- | --- | --- | --- | --- | --- |
| 1   | Sí  | Sí  | Sí  | Sí  | No  | Sí  |
| 2   | No  | Sí  | Sí  | Sí  | No  | Sí  |
| 3   | Sí  | Sí  | Sí  | Sí  | Sí  | Sí  |
| 4   | Sí  | Sí  | Sí  | Sí  | Sí  | Sí  |
| 5   | Sí  | Sí  | Sí  | Sí  | Sí  | Sí  |
| 6   | Sí  | Sí  | Sí  | Sí  | Sí  | Sí  |

Mediante el checklist pudimos identificar ciertos aspectos a mejorar. En particular, la User Story de “Gestión de wallet y métodos de pago” podría no ser completamente atómica, ya que abarca varias funcionalidades (agregar saldo, extraer dinero, ver saldo, validar métodos, etc.).

Algo similar ocurre con la User Story de la watchlist, que podría haberse dividido entre la gestión de los activos y la visualización de la información o las opciones de compra y venta.

Son aspectos que podrían revisarse en el futuro para lograr cumplir de mejor manera los criterios INVEST.

### Verificación de Use Cases

Checklist en base a condiciones que se espera que sean cumplidas para un caso de uso.

1. ¿Cumple el caso de uso un único objetivo o tarea?
2. ¿Es su objetivo un resultado medible para el usuario?
3. ¿Queda claro qué actor(es) participan y benefician del caso de uso?
4. ¿Existe una secuencia lógica en los pasos que permita entender las transacciones
   entre actor y sistema?
5. ¿Es el nivel de abstracción de las transacciones adecuado para el caso de uso?
6. ¿Está el caso de uso libre de detalles de implementación de posibles soluciones?
7. ¿Se documentan todos los posibles cursos alternativos?
8. ¿Existen pre y post condiciones que contextualicen correctamente el caso de uso?

| **UC**              | 1: Único objetivo | 2: Resultado medible | 3: Actores claros | 4: Secuencia lógica | 5: Nivel de abstracción | 6: Libre de detalles de implementación | 7: Cursos alternativos documentados | 8: Pre/Post condiciones |
| ------------------- | ----------------- | -------------------- | ----------------- | ------------------- | ----------------------- | -------------------------------------- | ----------------------------------- | ----------------------- |
| **UC1-Portfolio**   | Sí                | Sí                   | Sí                | Sí                  | Sí                      | Sí                                     | Sí                                  | Sí                      |
| **UC2-Operaciones** | Sí                | Sí                   | Sí                | Sí                  | Sí                      | Sí                                     | No                                  | Sí                      |
| **UC3-Mercado**     | Sí                | Sí                   | Sí                | Sí                  | Sí                      | Sí                                     | Sí                                  | Sí                      |
| **UC4-Descubrir**   | Sí                | Sí                   | Sí                | Sí                  | Sí                      | Sí                                     | Sí                                  | Sí                      |

- **Conclusión:**  
  En general, los casos de uso cumplen con los criterios de calidad: tienen un único objetivo, resultados medibles, actores claramente definidos, secuencia lógica, nivel de abstracción adecuado y pre/post condiciones completas.
  Sin embargo se notó una oportunidad de mejora en la documentación de los cursos alternativos del **UC2 – Operaciones:**, esta implicaría detallar los manejos de errores a la hora de hacer una operación, por ejemplo si hay un fallo en el servidor, falta de conexión, etc.

### Validación:

Para la validación le mostramos a la misma persona a la que habíamos entrevistado, tanto los requisitos funcionales, como principalmente los bocetos de los casos de uso, y presentamos alguno por arriba, ya que estos en general están muy relacionados a los requisitos y no quisimos ser demasiado repetitivos.

Estuvo bastante de acuerdo en general, con la mayoría de funcionalidades y en la parte educativa, como academia, foros y demás, resaltó más que nada la gran utilidad del portfolio virtual, ya que el poder simular operaciones hace que puedas aprender en la práctica y sin riesgos.

En la estructura de bocetos como el de los casos de uso de descubrir y portfolio, estuvo de acuerdo con la estructura aunque dijo que la paleta de colores, le resultaba un poco incómoda o fea. También en el boceto del panel de operación, dijo que poner un porcentaje suelto en el costo de apertura no quedaba demasiado claro y que al poner el importe no hay ningún indicador de cuantas unidades se están comprando.

Estas observaciones serán tomadas en cuenta para próximas mejoras y sirvieron para ver errores que a veces son más difíciles de detectar desde dentro.

---

## Descripción del Trabajo Individual

| Participante    | Tareas clave                                                                                                                                                                       | Horas totales |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| Manuela Campón  | Sección repositorio Git, requisitos (más que nada los funcionales), bocetado de UC, priorización de requisitos, colaboración en MER, verificación de UC, introducciones en general | 40 aprox      |
| Joaquín Ramírez | Investigación (ingeniería inversa y observación), requisitos (más que nada los no funcionales), bocetado de UC, colaboración en MER, validación.                                   | 40 aprox      |
| Nicolás Silva   | Sección entrevista(info y recortes del video), US y UC, colaboración MER(RNEs), verificación US, bocetos UC, revisiones generales                                                  | 40 aprox      |

Se trabajó la mayoria del tiempo de forma sincronizada, en paralelo y en llamada, pero abordando distintos temas o secciones del informe. Las tareas fueron divididas pero siempre se contaba con la retroalimentación del equipo, en lo que cada uno iba haciendo. Debido a esto la cantidad de horas es similar entre todos, a pesar de haber hecho distintas cosas. También hay algunos commits en ramas ajenas para agregar o corregir pequeñas cosas relacionadas a la sección de la que otro estaba encargado.

---

## Reflexión

La dinámica de trabajo y comunicación fue bastante llevadera, ya que no es la primera vez que hacemos un trabajo en grupo y conocemos nuestras formas. A su vez, una dificultad común fue la organización en cuanto a tiempos para hacer avances, aunque tampoco fue demasiado limitante, porque al cursar las mismas materias y ser equipo en la mayoría de ellas, en ese aspecto compartíamos horarios.

Una de las dificultades para todos fue la falta de conocimiento previo acerca del mundo del trading, nos llevó un tiempo entender conceptos, aunque esta complicación fue disminuyendo a medida que le dedicabamos más horas y empezó a haber más fluidez.

Creemos que una buena decisión, fue el manejo de ramas personales, para dividirnos fácilmente el trabajo y luego el uso del preMain para poder fusionar todo lo realizado y de ser necesario algun pequeño cambio una vez que todo estaba unido, con una visión más general, previo al pasaje a main.

Pudimos habernos organizado mejor en cuanto a la gestión de tiempo, pensando en llegar con más tiempo de sobra a la entrega y de esa manera haber repartido más las horas entre días, ya que por ejemplo previo al primer checkpoint hubo algún día de casi 10 horas de trabajo.

Igualmente, creemos que en general nos compaginamos bien y logramos una buena dinámica.
