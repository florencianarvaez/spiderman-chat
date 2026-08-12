import { describe, it, expect, vi, afterEach } from "vitest";

describe("fetch de la API", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("devuelve una respuesta simulada sin usar la red", async () => {
    const mockResponse = {
      reply: "Hola, soy Spider-Man"
    };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockResponse
      })
    );

    const response = await fetch("/api/functions", {
      method: "POST"
    });

    const data = await response.json();

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith("/api/functions", {
      method: "POST"
    });
    expect(data.reply).toBe("Hola, soy Spider-Man");
  });
});

