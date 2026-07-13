import type { Exercise } from "../types/exercise";

const defaultSuggestionLimit = 6;

export function normalizeSearchTerm(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getExerciseSearchValues(exercise: Exercise): string[] {
  return [exercise.title, ...exercise.searchTerms];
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
    getExerciseSearchValues(exercise).some((term) =>
      normalizeSearchTerm(term).includes(normalizedSearchTerm)
    )
  );
}

export function findExerciseSuggestions(
  exercises: Exercise[],
  searchTerm: string,
  limit = defaultSuggestionLimit
): Exercise[] {
  const normalizedSearchTerm = normalizeSearchTerm(searchTerm);

  if (!normalizedSearchTerm) {
    return [];
  }

  return exercises
    .map((exercise) => {
      const normalizedValues = getExerciseSearchValues(exercise).map((term) =>
        normalizeSearchTerm(term)
      );
      const startsWithSearchTerm = normalizedValues.some((term) =>
        term.startsWith(normalizedSearchTerm)
      );
      const includesSearchTerm = normalizedValues.some((term) =>
        term.includes(normalizedSearchTerm)
      );

      if (!includesSearchTerm) {
        return undefined;
      }

      return {
        exercise,
        score: startsWithSearchTerm ? 0 : 1
      };
    })
    .filter((result): result is { exercise: Exercise; score: number } =>
      Boolean(result)
    )
    .sort((first, second) => first.score - second.score)
    .slice(0, limit)
    .map((result) => result.exercise);
}
