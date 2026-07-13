import { useMemo, useState } from "react";
import styles from "./App.module.css";
import { AppFooter } from "./components/AppFooter/AppFooter";
import { AppHeader } from "./components/AppHeader/AppHeader";
import { ExerciseResults } from "./components/ExerciseResults/ExerciseResults";
import { ExerciseSearch } from "./components/ExerciseSearch/ExerciseSearch";
import { SalesBanner } from "./components/SalesBanner/SalesBanner";
import { exercises } from "./data/exercises";
import {
  findExerciseBySearchTerm,
  findExerciseSuggestions
} from "./services/exerciseSearch";
import type { Exercise } from "./types/exercise";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const selectedExercise = useMemo(
    () => findExerciseBySearchTerm(exercises, searchTerm),
    [searchTerm]
  );

  const exerciseSuggestions = useMemo(
    () => findExerciseSuggestions(exercises, searchTerm),
    [searchTerm]
  );

  function handleSelectExercise(exercise: Exercise) {
    setSearchTerm(exercise.title);
  }

  return (
    <div className={styles.container}>
      <AppHeader />
      <SalesBanner />
      <ExerciseSearch
        value={searchTerm}
        suggestions={exerciseSuggestions}
        onChange={setSearchTerm}
        onSelect={handleSelectExercise}
      />
      <ExerciseResults exercise={selectedExercise} />
      <AppFooter />
    </div>
  );
}
