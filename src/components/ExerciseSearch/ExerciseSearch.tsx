import { useId, useState, type KeyboardEvent } from "react";
import type { Exercise } from "../../types/exercise";
import styles from "./ExerciseSearch.module.css";

type ExerciseSearchProps = {
  value: string;
  suggestions: Exercise[];
  onChange: (value: string) => void;
  onSelect: (exercise: Exercise) => void;
};

export function ExerciseSearch({
  value,
  suggestions,
  onChange,
  onSelect
}: ExerciseSearchProps) {
  const listboxId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const hasSuggestions = suggestions.length > 0;
  const shouldShowSuggestions = isOpen && hasSuggestions;
  const activeSuggestionIndex = Math.min(activeIndex, suggestions.length - 1);

  function selectSuggestion(exercise: Exercise) {
    onSelect(exercise);
    setIsOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!hasSuggestions) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((currentIndex) =>
        currentIndex === suggestions.length - 1 ? 0 : currentIndex + 1
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((currentIndex) =>
        currentIndex === 0 ? suggestions.length - 1 : currentIndex - 1
      );
    }

    if (event.key === "Enter" && shouldShowSuggestions) {
      event.preventDefault();
      selectSuggestion(suggestions[activeSuggestionIndex]);
    }

    if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  return (
    <section className={styles.section}>
      <h2>Qual exercício você deseja modificar agora?</h2>
      <div className={styles.searchContainer}>
        <input
          aria-label="Buscar exercício"
          aria-activedescendant={
            shouldShowSuggestions
              ? `${listboxId}-option-${suggestions[activeSuggestionIndex].id}`
              : undefined
          }
          aria-autocomplete="list"
          aria-controls={listboxId}
          aria-expanded={shouldShowSuggestions}
          className={styles.input}
          role="combobox"
          type="text"
          value={value}
          onBlur={() => setIsOpen(false)}
          onChange={(event) => {
            onChange(event.target.value);
            setActiveIndex(0);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Ex: substituir agachamento, variação de leg press, alternativa para afundo..."
        />
        {shouldShowSuggestions ? (
          <ul className={styles.suggestions} id={listboxId} role="listbox">
            {suggestions.map((exercise, index) => (
              <li
                aria-selected={index === activeSuggestionIndex}
                className={`${styles.suggestion} ${
                  index === activeSuggestionIndex
                    ? styles.activeSuggestion
                    : ""
                }`}
                id={`${listboxId}-option-${exercise.id}`}
                key={exercise.id}
                onMouseDown={(event) => {
                  event.preventDefault();
                  selectSuggestion(exercise);
                }}
                onMouseEnter={() => setActiveIndex(index)}
                role="option"
              >
                {exercise.title}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
