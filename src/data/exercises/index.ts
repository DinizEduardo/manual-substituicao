import { coreExercises } from "./core";
import { lowerBodyExercises } from "./lowerBody";
import { upperBodyExercises } from "./upperBody";

export const exercises = [
  ...lowerBodyExercises,
  ...upperBodyExercises,
  ...coreExercises
];

export { coreExercises, lowerBodyExercises, upperBodyExercises };
