export type ExerciseLevel = {
  name: string;
  image: string;
  description: string;
  steps: string[];
};

export type Exercise = {
  id: string;
  searchTerms: string[];
  title: string;
  regression: ExerciseLevel;
  baseline: ExerciseLevel;
  progression: ExerciseLevel;
};
