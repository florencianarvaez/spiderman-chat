import { describe, it, expect } from "vitest";
import {
  createMessage,
  getReplyFromApi,
  isValidMessage
} from "../src/utils.js";

describe("utils", () => {
  it("crea correctamente un mensaje", () => {
    const message = createMessage("user", "Hola");

    expect(message).toEqual({
      role: "user",
      text: "Hola"
    });
  });

  it("extrae correctamente la respuesta de la API", () => {
    const data = {
      reply: "Hola, soy Spider-Man"
    };

    expect(getReplyFromApi(data)).toBe("Hola, soy Spider-Man");
  });

  it("devuelve null si la API no contiene reply", () => {
    const data = {};

    expect(getReplyFromApi(data)).toBeNull();
  });

  it("valida correctamente un mensaje con contenido", () => {
    expect(isValidMessage("Hola")).toBe(true);
  });

  it("rechaza mensajes vacíos", () => {
    expect(isValidMessage("   ")).toBe(false);
  });
});

