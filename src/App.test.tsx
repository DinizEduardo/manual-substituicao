import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("exibe orientacao inicial quando a busca esta vazia", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "Busque um exercício para adaptar"
      })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: "Variações e Ajustes de Movimento: Agachamento Livre com Barra"
      })
    ).not.toBeInTheDocument();
  });

  it("exibe mensagem informativa quando nao ha resultado", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Buscar exercício"), {
      target: { value: "termo sem resultado" }
    });

    expect(screen.getByText(/Nenhum termo encontrado/i)).toBeInTheDocument();
  });

  it("exibe sugestoes e seleciona uma opcao com clique", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Buscar exercício"), {
      target: { value: "leg" }
    });

    fireEvent.mouseDown(
      screen.getByRole("option", {
        name: /Leg Press/i
      })
    );

    expect(screen.getByLabelText("Buscar exercício")).toHaveValue(
      "Leg Press 45°"
    );
    expect(
      screen.getByRole("heading", {
        name: "Variações e Ajustes de Movimento: Leg Press 45°"
      })
    ).toBeInTheDocument();
  });

  it("seleciona a primeira sugestao com Enter", () => {
    render(<App />);

    const searchInput = screen.getByLabelText("Buscar exercício");
    fireEvent.change(searchInput, {
      target: { value: "triceps" }
    });
    fireEvent.keyDown(searchInput, {
      key: "Enter"
    });

    expect(searchInput).toHaveValue("Tríceps");
  });

  it("exibe sugestoes sem o prefixo do titulo", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Buscar exercício"), {
      target: { value: "leg" }
    });

    expect(
      screen.getByRole("option", {
        name: "Leg Press 45°"
      })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("option", {
        name: "Variações e Ajustes de Movimento: Leg Press 45°"
      })
    ).not.toBeInTheDocument();
  });

  it("remove prefixos tambem nas sugestoes de core", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Buscar exercício"), {
      target: { value: "prancha lateral" }
    });

    expect(
      screen.getByRole("option", {
        name: "Prancha Lateral"
      })
    ).toBeInTheDocument();
  });

  it("exibe fallback quando uma imagem nao carrega", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Buscar exercício"), {
      target: { value: "agachamento" }
    });

    fireEvent.error(screen.getByAltText("Agachamento Frontal"));

    expect(screen.getByText("Demonstração Visual")).toBeInTheDocument();
  });
});
