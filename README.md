# Chat con Spider-Man 🕷️

Single Page Application desarrollada como Proyecto Integrador 3.

La aplicación permite al usuario mantener una conversación con Spider-Man utilizando Google Gemini AI.

## Personaje elegido

El personaje elegido para este proyecto es Spider-Man.

Spider-Man fue seleccionado por tener una personalidad fácilmente reconocible: es simpático, inteligente, sarcástico y suele utilizar el humor incluso en situaciones difíciles.

Mediante un system prompt se define su personalidad para que las respuestas generadas por Gemini sean breves, naturales y apropiadas para una conversación de chat.

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- History API
- Fetch API
- Google Gemini AI
- Vercel Serverless Functions
- Vitest
- Vercel

## Ejecutar el proyecto localmente

### 1. Instalar dependencias

Después de clonar el repositorio, ejecutar:

```bash
npm install
```

### 2. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto y agregar:

```env
GEMINI_API_KEY=tu_api_key_de_gemini
```

La API key puede obtenerse desde Google AI Studio.

El archivo `.env` no debe subirse al repositorio. El proyecto incluye un archivo `.env.example` como referencia.

### 3. Ejecutar el proyecto

Para iniciar el entorno local de Vercel:

```bash
npx vercel dev
```

La aplicación estará disponible normalmente en:

```text
http://localhost:3000/home
```

## Ejecutar los tests

Para ejecutar los tests unitarios con Vitest:

```bash
npm test
```

El proyecto incluye tests unitarios para validar funciones relacionadas con la creación, validación y transformación de mensajes.

## Despliegue en Vercel

Para desplegar la aplicación en Vercel:

1. Subir el proyecto a un repositorio de GitHub.
2. Iniciar sesión en Vercel.
3. Importar el repositorio de GitHub.
4. Configurar la variable de entorno `GEMINI_API_KEY` desde la configuración del proyecto en Vercel.
5. Realizar el deployment.
6. Verificar que las rutas `/home`, `/chat` y `/about` funcionen correctamente.
7. Comprobar que la Serverless Function pueda comunicarse con Gemini en producción.

## Uso de inteligencia artificial durante el desarrollo

Se utilizó inteligencia artificial como herramienta de apoyo durante el desarrollo del proyecto.

La IA se utilizó principalmente para:

- Comprender los requisitos del proyecto y dividir el desarrollo en etapas.
- Diseñar la estructura inicial de la SPA.
- Implementar y revisar el routing mediante History API.
- Comprender la integración entre el frontend, Vercel Serverless Functions y Gemini.
- Diseñar el system prompt utilizado para definir la personalidad de Spider-Man.
- Identificar y solucionar errores durante el desarrollo.
- Crear y revisar tests unitarios con Vitest.
- Mejorar la organización y documentación del proyecto.

### Ejemplos de prompts utilizados

- "¿Cómo puedo implementar routing en una SPA utilizando History API?"
- "¿Cómo puedo conectar una aplicación JavaScript con Gemini sin exponer la API key en el frontend?"
- "Ayúdame a crear un system prompt para que Gemini responda con la personalidad de Spider-Man."
- "¿Cómo puedo mantener el historial de conversación y enviarlo a Gemini?"
- "Ayúdame a crear tests unitarios con Vitest para las funciones utilitarias del proyecto."
- "¿Cómo puedo manejar los estados de carga y error mientras espero una respuesta de la API?"

Las respuestas generadas por IA fueron revisadas y probadas durante el desarrollo. Las decisiones finales sobre la estructura del proyecto, la interfaz, el personaje, el comportamiento del chat y la implementación fueron tomadas y verificadas durante el proceso de desarrollo.

## Capturas de pantalla

Las capturas de pantalla de la aplicación funcionando se agregarán una vez finalizado el deployment.

## Aplicación desplegada

La URL pública de Vercel se agregará una vez realizado el deployment.

