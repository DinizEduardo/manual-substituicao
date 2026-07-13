import { describe, expect, it } from "vitest";
import { exercises } from "../data/exercises";
import {
  findExerciseBySearchTerm,
  normalizeSearchTerm
} from "./exerciseSearch";

describe("exerciseSearch", () => {
  it("remove acentos da busca", () => {
    expect(normalizeSearchTerm("  Elevação   Pélvica  ")).toBe(
      "elevacao pelvica"
    );
  });

  it("busca por triceps", () => {
    expect(findExerciseBySearchTerm(exercises, "triceps")?.id).toBe("triceps");
  });

  it("busca por bulgaro", () => {
    expect(findExerciseBySearchTerm(exercises, "bulgaro")?.id).toBe(
      "agachamentounilateral"
    );
  });

  it("busca por passada", () => {
    expect(findExerciseBySearchTerm(exercises, "passada")?.id).toBe(
      "passadas"
    );
  });

  it("retorna undefined quando nao encontra resultado", () => {
    expect(findExerciseBySearchTerm(exercises, "exercicio inexistente")).toBe(
      undefined
    );
  });
});
