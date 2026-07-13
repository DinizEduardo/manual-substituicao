import type { Exercise } from "../types/exercise";

export function normalizeSearchTerm(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function findExerciseBySearchTerm(
  exercises: Exercise[],
  searchTerm: string
): Exercise | undefined {
  const normalizedSearchTerm = normalizeSearchTerm(searchTerm);

  if (!normalizedSearchTerm) {
    return exercises[0];
  }

  return exercises.find((exercise) =>
    exercise.searchTerms.some((term) =>
      normalizeSearchTerm(term).includes(normalizedSearchTerm)
    )
  );
}
