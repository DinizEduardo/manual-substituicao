import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("exibe o primeiro exercicio quando a busca esta vazia", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "Variações e Ajustes de Movimento: Agachamento Livre com Barra"
      })
    ).toBeInTheDocument();
  });

  it("exibe mensagem informativa quando nao ha resultado", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Buscar exercício"), {
      target: { value: "termo sem resultado" }
    });

    expect(screen.getByText(/Nenhum termo encontrado/i)).toBeInTheDocument();
  });

  it("exibe fallback quando uma imagem nao carrega", () => {
    render(<App />);

    fireEvent.error(screen.getByAltText("Agachamento Frontal"));

    expect(screen.getByText("Demonstração Visual")).toBeInTheDocument();
  });
});
