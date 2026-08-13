# Chat con Personajes IA 🤖💬

Aplicación web tipo **Single Page Application (SPA)** que permite conversar con distintos personajes utilizando Inteligencia Artificial.

El usuario puede elegir entre **Spider-Man, Batman y Barbie**. Cada personaje tiene su propia personalidad, saludo, estilo visual y forma de responder.

## 🎭 Personajes

Aunque la consigna requiere un personaje ficticio, el proyecto fue ampliado para permitir elegir entre tres personajes diferentes:

### 🕷️ Spider-Man
Tiene una personalidad juvenil, amigable y divertida. Responde de manera cercana y utiliza referencias relacionadas con su vida como superhéroe y héroe del vecindario.

### 🦇 Batman
Mantiene una personalidad seria, reservada y estratégica. Sus respuestas son más directas y conservan el tono característico del personaje.

### 💖 Barbie
Tiene una personalidad alegre, positiva, cercana y entusiasta, utilizando un estilo de conversación más expresivo.

Los personajes se encuentran definidos en `src/characters.js`. Cada uno posee su propio saludo, configuración visual y **system prompt**, permitiendo reutilizar la misma lógica del chat mientras Gemini adapta sus respuestas al personaje seleccionado.


La aplicación utiliza **Google Gemini** para generar las respuestas y **Vercel Serverless Functions** para realizar las consultas a la API de forma segura.

## 🌐 Demo

La aplicación está desplegada en Vercel:

https://spiderman-chat.vercel.app

## ✨ Funcionalidades

- Navegación SPA sin recargar completamente la página.
- Secciones Home, Personajes y About.
- Selección entre tres personajes:
  - 🕷️ Spider-Man
  - 🦇 Batman
  - 💖 Barbie
- Chat individual con cada personaje.
- Personalidades diferentes mediante system prompts.
- Respuestas generadas mediante Google Gemini.
- Mensaje inicial personalizado para cada personaje.
- Diseño visual diferente según el personaje seleccionado.
- Interfaz responsive para computadora y dispositivos móviles.
- Manejo de errores cuando la API no puede responder.
- API key protegida mediante variables de entorno.
- Tests automatizados con Vitest.
- Despliegue en producción mediante Vercel.

## 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- History API
- Google Gemini API
- Vercel Serverless Functions
- Vitest
- Node.js
- Git
- GitHub
- Vercel

## 📁 Estructura del proyecto

```text
spiderman-chat/
│
├── api/
│   └── functions.js
│
├── docs/
│   └── images/
│       └── evidencias de uso de IA
│
├── src/
│   ├── app.js
│   ├── characters.js
│   ├── chat.js
│   ├── index.html
│   ├── styles.css
│   └── utils.js
│
├── tests/
│   ├── app.test.js
│   └── utils.test.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── vercel.json
```

## 🧭 Navegación

La aplicación utiliza **History API** para implementar navegación del lado del cliente.

Las principales rutas son:

```text
/home
/chat
/about
```

La ruta `/chat` permite seleccionar un personaje.

Una vez seleccionado, el personaje se identifica mediante un parámetro en la URL:

```text
/chat?character=spiderman
/chat?character=batman
/chat?character=barbie
```

Esto permite mantener una única vista de chat y modificar dinámicamente su contenido según el personaje elegido.


## 🤖 Integración con Inteligencia Artificial

Las respuestas del chat son generadas mediante **Google Gemini**.

El frontend envía el mensaje del usuario a una función del backend ubicada en:

```text
api/functions.js
```

Esta función se comunica con Gemini y devuelve la respuesta al frontend.

La API key no se encuentra escrita directamente en el código fuente. Se utiliza la variable de entorno:

```text
GEMINI_API_KEY
```

El archivo `.env` está incluido en `.gitignore` para evitar publicar información sensible en GitHub.

## 🔐 Variables de entorno

Para ejecutar el proyecto es necesario disponer de una API key de Google Gemini.

Crear un archivo `.env` tomando como referencia `.env.example`:

```text
GEMINI_API_KEY=tu_api_key
```

Nunca se debe subir la API key real al repositorio.

En producción, `GEMINI_API_KEY` debe configurarse como variable de entorno dentro de Vercel.

## 🧪 Tests

El proyecto utiliza **Vitest** para realizar pruebas automatizadas.

Para ejecutar los tests:

```bash
npm test
```

Se probaron funciones auxiliares relacionadas con:

- Creación de mensajes.
- Validación de mensajes.
- Procesamiento de respuestas recibidas desde la API.
- Comportamiento básico de la aplicación.

Durante el desarrollo también se utilizaron los tests para detectar errores y comprobar que los cambios realizados no rompieran funcionalidades existentes.

## 🚀 Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/florencianarvaez/spiderman-chat.git
```

### 2. Entrar al proyecto

```bash
cd spiderman-chat
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar la variable de entorno

Crear un archivo `.env`:

```text
GEMINI_API_KEY=tu_api_key
```

### 5. Ejecutar el proyecto

El proyecto puede ejecutarse utilizando Vercel CLI:

```bash
npx vercel dev
```

Después se puede abrir la dirección local indicada por la terminal en el navegador.

## ☁️ Deploy

El proyecto está desplegado utilizando **Vercel**.

La Serverless Function y el frontend se publican juntos y la API key se configura como una variable de entorno de producción.

Aplicación publicada:

https://spiderman-chat.vercel.app

## 🧠 Uso de Inteligencia Artificial durante el desarrollo

Además de utilizar Google Gemini como parte funcional de la aplicación, durante el desarrollo utilicé ChatGPT como herramienta de apoyo.

Algunos usos concretos fueron:

### 1. Separación de responsabilidades

ChatGPT fue utilizado como apoyo para separar parte de la lógica en funciones auxiliares dentro de `utils.js`, incluyendo funciones para:

- Crear objetos de mensaje.
- Obtener correctamente una respuesta proveniente de la API.
- Validar que un mensaje ingresado por el usuario no esté vacío.

Esto permitió organizar mejor el código y facilitar posteriormente la creación de tests.

### 2. Implementación de tests

Se utilizó IA como apoyo para configurar **Vitest**, crear casos de prueba y ejecutar los tests desde la terminal.

Durante este proceso se detectó, por ejemplo, que `tests/app.test.js` estaba vacío y Vitest lo interpretaba como una suite de tests inválida.

A partir del error mostrado por la terminal se analizó el problema, se corrigió el archivo y se volvieron a ejecutar las pruebas.

### 3. Debugging

ChatGPT fue utilizado para analizar mensajes de error y buscar la causa de distintos problemas encontrados durante el desarrollo.

### 4. Navegación de la SPA

La IA ayudó a revisar la implementación de las rutas utilizando **History API**.

Durante el desarrollo se detectó un problema por el cual la opción "Personajes" dirigía nuevamente a Home.

Se revisaron las rutas y enlaces y se corrigió la navegación para mantener tres secciones con responsabilidades diferentes:

```text
Home → presentación de la aplicación
Personajes → selección del personaje
About → información del proyecto
```

### 5. Incorporación de múltiples personajes

El proyecto comenzó centrado en Spider-Man y posteriormente se amplió para permitir conversaciones con varios personajes.

Con apoyo de IA se reorganizó la aplicación para reutilizar el mismo sistema de chat con:

- Spider-Man.
- Batman.
- Barbie.

Cada personaje mantiene una personalidad y una presentación diferente.

### 6. Diseño e interfaz

También se utilizó ChatGPT como apoyo durante distintas iteraciones de la interfaz.

Se realizaron cambios en:

- Pantalla de selección de personajes.
- Chat.
- Barra de navegación.
- Colores y estilos específicos de cada personaje.
- Organización de las diferentes secciones.

Los cambios visuales fueron revisados directamente en el navegador y modificados de manera iterativa.

### 7. Despliegue con Vercel

La IA fue utilizada como guía durante el proceso de despliegue.

Cuando el comando:

```bash
vercel
```

no fue reconocido en Windows, se identificó que podía utilizarse la versión instalada en el proyecto mediante:

```bash
npx vercel
```

Esto permitió continuar con el deployment sin realizar una instalación global adicional.

### 8. Resolución de un error en producción

Después del primer deployment, la aplicación cargaba correctamente en Vercel, pero Gemini no respondía y el chat mostraba:

```text
Ups, parece que algo salió mal. Intenta de nuevo.
```

Con ayuda de ChatGPT se analizó la diferencia entre el entorno local y producción y se identificó que `GEMINI_API_KEY` existía localmente pero todavía no estaba configurada en el entorno de producción de Vercel.

Se agregó la variable de entorno de manera segura y se realizó nuevamente el deployment.

Después de esta corrección, el chat comenzó a responder correctamente también en producción.

## 📸 Evidencias del uso de IA

Durante el desarrollo se guardaron capturas del proceso de trabajo con ChatGPT en las que se pueden observar ejemplos reales de:

- Creación y explicación de funciones auxiliares.
- Configuración y ejecución de tests.
- Detección y resolución de errores en Vitest.
- Corrección de la navegación SPA.
- Evolución de la interfaz y selección de personajes.
- Resolución de problemas con Vercel.
- Diagnóstico del error de Gemini en producción.
- Configuración de variables de entorno.

Las capturas se encuentran disponibles en la carpeta:

```text
docs/images/
```

Estas evidencias muestran el uso de IA como herramienta de asistencia durante distintas etapas del desarrollo y debugging del proyecto.

## 🖼️ Capturas de la aplicación funcionando

### Selección de personajes

![Selección de personajes](docs/images/elegitupersonaje.png)

### Chat con Spider-Man

![Chat con Spider-Man](docs/images/chatspiderman.png)

### Chat con Batman

![Chat con Batman](docs/images/chatbatman.png)

### Chat con Barbie

![Chat con Barbie](docs/images/chatbarbie.png)

### Versión móvil

![Aplicación desde dispositivo móvil](docs/images/celular1.png)


## 📱 Responsive

La aplicación fue probada tanto en computadora como en teléfono móvil.

La interfaz se adapta a diferentes tamaños de pantalla y permite navegar entre las secciones, seleccionar personajes y utilizar el chat desde dispositivos móviles.

## 👩‍💻 Autora

**Florencia Narvaez**

Proyecto desarrollado como ejercicio de programación web, integración de APIs e Inteligencia Artificial.

