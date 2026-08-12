import {
  createMessage,
  getReplyFromApi,
  isValidMessage
} from "./utils.js";

import { characters } from "./characters.js";

const conversationHistories = {
  spiderman: [],
  batman: [],
  barbie: []
};

export function setupChat() {
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#message-input");
  const messages = document.querySelector("#messages");

  if (!form || !input || !messages) return;

  const params = new URLSearchParams(window.location.search);

  const characterId = params.get("character") || "spiderman";

  const character =
    characters[characterId] || characters.spiderman;

  const conversationHistory =
    conversationHistories[character.id];

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const text = input.value;

    if (!isValidMessage(text)) return;

    const userMessageData = createMessage(
      "user",
      text.trim()
    );

    conversationHistory.push(userMessageData);

    const userMessage = document.createElement("div");
    userMessage.classList.add(
      "message",
      "user-message"
    );

    userMessage.innerHTML = `
      <p>${userMessageData.text}</p>
    `;

    messages.appendChild(userMessage);

    input.value = "";

    const typingMessage =
      document.createElement("div");

    typingMessage.classList.add(
      "message",
      "character-message"
    );

    typingMessage.innerHTML = `
      <p>${character.name} está escribiendo...</p>
    `;

    messages.appendChild(typingMessage);

    messages.scrollTop =
      messages.scrollHeight;

    try {
      const response = await fetch(
        "/api/functions",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            character: character.id,
            messages: conversationHistory
          })
        }
      );

      const data = await response.json();

      typingMessage.remove();

      if (!response.ok) {
        throw new Error(
          data.error ||
          "Error al obtener respuesta"
        );
      }

      const reply = getReplyFromApi(data);

      if (!reply) {
        throw new Error(
          "La respuesta de la API no es válida"
        );
      }

      const characterMessageData =
        createMessage("model", reply);

      conversationHistory.push(
        characterMessageData
      );

      const characterMessage =
        document.createElement("div");

      characterMessage.classList.add(
        "message",
        "character-message"
      );

      characterMessage.innerHTML = `
        <p>${characterMessageData.text}</p>
      `;

      messages.appendChild(characterMessage);

      messages.scrollTop =
        messages.scrollHeight;

    } catch (error) {
      typingMessage.remove();

      const errorMessage =
        document.createElement("div");

      errorMessage.classList.add(
        "message",
        "character-message"
      );

      errorMessage.innerHTML = `
        <p>Ups, parece que algo salió mal. Intenta de nuevo.</p>
      `;

      messages.appendChild(errorMessage);

      messages.scrollTop =
        messages.scrollHeight;
    }
  });
}

