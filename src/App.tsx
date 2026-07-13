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
  findExerciseSuggestions,
  getExerciseDisplayName
} from "./services/exerciseSearch";
import type { Exercise } from "./types/exercise";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const hasSearchTerm = searchTerm.trim().length > 0;

  const selectedExercise = useMemo(
    () => (hasSearchTerm ? findExerciseBySearchTerm(exercises, searchTerm) : undefined),
    [hasSearchTerm, searchTerm]
  );

  const exerciseSuggestions = useMemo(
    () => findExerciseSuggestions(exercises, searchTerm),
    [searchTerm]
  );

  function handleSelectExercise(exercise: Exercise) {
    setSearchTerm(getExerciseDisplayName(exercise));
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
      <ExerciseResults exercise={selectedExercise} hasSearchTerm={hasSearchTerm} />
      <AppFooter />
    </div>
  );
}
