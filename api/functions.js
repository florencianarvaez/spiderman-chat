import { characters } from "../src/characters.js";

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return Response.json(
        { error: "Método no permitido" },
        { status: 405 }
      );
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return Response.json(
          { error: "No se encontró GEMINI_API_KEY" },
          { status: 500 }
        );
      }

      const body = await request.json();

      const messages = body.messages;
      const characterId = body.character || "spiderman";

      if (!messages || !Array.isArray(messages)) {
        return Response.json(
          { error: "El historial de mensajes es obligatorio" },
          { status: 400 }
        );
      }

      const character =
        characters[characterId] || characters.spiderman;

      const contents = messages.map((message) => ({
        role: message.role,
        parts: [
          {
            text: message.text
          }
        ]
      }));

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey
          },

          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: character.prompt
                }
              ]
            },

            contents: contents
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return Response.json(
          {
            error: "Error al comunicarse con Gemini",
            details: data
          },
          { status: response.status }
        );
      }

      const reply =
        data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!reply) {
        return Response.json(
          { error: "Gemini no devolvió una respuesta válida" },
          { status: 500 }
        );
      }

      return Response.json({
        reply: reply
      });

    } catch (error) {
      return Response.json(
        { error: "Error interno del servidor" },
        { status: 500 }
      );
    }
  }
};

