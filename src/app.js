import { setupChat } from "./chat.js";
import { characters } from "./characters.js";

const app = document.querySelector("#app");

const routes = {
  "/home": `
    <section class="hero">
      <h1>Chateá con tus personajes favoritos</h1>

      <p>
        Conversá con Spider-Man, Batman o Barbie. Cada personaje tiene una
        personalidad propia y responde mediante inteligencia artificial.
      </p>

      <a href="/chat" data-link class="chat-button">
        Elegir personaje
      </a>
    </section>
  `,

  "/chat": `
    <section class="hero">
      <h1>Elegí tu personaje</h1>

      <div class="character-grid">

        <a href="/chat?character=spiderman" data-link class="character-card">
          <div class="character-emoji">🕷️</div>
          <h2>Spider-Man</h2>
          <p class="character-description">
            Héroe joven, amigable y sarcástico.
          </p>
        </a>

        <a href="/chat?character=batman" data-link class="character-card">
          <div class="character-emoji">🦇</div>
          <h2>Batman</h2>
          <p class="character-description">
            Serio, estratégico y reservado.
          </p>
        </a>

        <a href="/chat?character=barbie" data-link class="character-card">
          <div class="character-emoji">💖</div>
          <h2>Barbie</h2>
          <p class="character-description">
            Alegre, optimista y entusiasta.
          </p>
        </a>

      </div>
    </section>
  `,

  "/about": `
    <section class="about-page">
      <h1>Sobre este proyecto</h1>

      <p>
        Esta aplicación permite conversar con distintos personajes mediante inteligencia artificial.
      </p>

      <p>
        Fue desarrollada como una Single Page Application utilizando JavaScript,
        History API, Google Gemini y Vercel Serverless Functions.
      </p>

      <p>
        Cada personaje utiliza un system prompt diferente para mantener su propia
        personalidad y estilo de conversación.
      </p>
    </section>
  `
};

function getSelectedCharacter() {
  const params = new URLSearchParams(window.location.search);

  const characterId = params.get("character");

  if (!characterId) {
    return null;
  }

  return characters[characterId] || null;
}

function renderCharacterChat(character) {
  app.innerHTML = `
    <section class="chat-page ${character.id}">

      <div class="chat-header">
        <div class="avatar">${character.emoji}</div>

        <div>
          <h1>${character.name}</h1>
          <p>
            <span class="status-dot"></span>
            Disponible para chatear
          </p>
        </div>
      </div>

      <div id="messages" class="messages">
        <div class="message character-message">
          <p>${character.greeting}</p>
        </div>
      </div>

      <form id="chat-form" class="chat-form">
        <input
          id="message-input"
          type="text"
          placeholder="Escribe un mensaje..."
          autocomplete="off"
        >

        <button type="submit">Enviar</button>
      </form>

    </section>
  `;

  setupChat();
}

function renderRoute() {
  const path = window.location.pathname;

  if (path === "/chat") {
    const character = getSelectedCharacter();

    if (character) {
      renderCharacterChat(character);
      return;
    }
  }

  const view = routes[path] || routes["/home"];

  app.innerHTML = view;
}

renderRoute();

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-link]");

  if (!link) return;

  event.preventDefault();

  const url = link.getAttribute("href");

  history.pushState({}, "", url);

  renderRoute();
});

window.addEventListener("popstate", () => {
  renderRoute();
});

