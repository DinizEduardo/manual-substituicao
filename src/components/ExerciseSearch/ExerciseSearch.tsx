import { useId, useState, type KeyboardEvent } from "react";
import type { Exercise } from "../../types/exercise";
import { getExerciseDisplayName } from "../../services/exerciseSearch";
import styles from "./ExerciseSearch.module.css";

type ExerciseSearchProps = {
  value: string;
  suggestions: Exercise[];
  onChange: (value: string) => void;
  onSelect: (exercise: Exercise) => void;
};

const exampleTerms = ["agachamento", "leg press", "afundo", "supino", "ombro"];

function ExerciseStickIcon({ exerciseId }: { exerciseId: string }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.suggestionIcon}
      fill="none"
      viewBox="0 0 32 32"
    >
      {exerciseId === "agachamento" ? (
        <>
          <circle cx="16" cy="6" r="3" />
          <path d="M16 9v7M10 13h12M16 16l-5 8M16 16l5 8M9 24h5M18 24h5" />
        </>
      ) : null}
      {exerciseId === "legpress" ? (
        <>
          <circle cx="10" cy="9" r="3" />
          <path d="M12 12l5 5M17 17l7-4M18 20h8M8 13l-3 7M5 20h8M13 20l4-3" />
        </>
      ) : null}
      {exerciseId === "afundo" ? (
        <>
          <circle cx="16" cy="6" r="3" />
          <path d="M16 9v7M11 13h10M16 16l-6 5M16 16l7 6M10 21h-4M23 22h4M12 21l3 5" />
        </>
      ) : null}
      {exerciseId === "agachamentounilateral" ? (
        <>
          <circle cx="16" cy="6" r="3" />
          <path d="M16 9v7M10 13h12M16 16l-5 9M16 16l5 3M11 25h-4M21 19h5" />
        </>
      ) : null}
      {exerciseId === "passadas" ? (
        <>
          <circle cx="14" cy="6" r="3" />
          <path d="M14 9l2 7M10 13l9 2M16 16l-7 4M16 16l6 7M9 20h-5M22 23h5M5 27h4M15 27h4M25 27h3" />
        </>
      ) : null}
      {exerciseId === "elevacaopelvica" ? (
        <>
          <circle cx="8" cy="15" r="3" />
          <path d="M11 15h7l6 5M4 22h23M18 15l4-5M22 10h6M24 20h4M6 22l-2 4M24 22l2 4" />
        </>
      ) : null}
      {exerciseId === "panturrilha" ? (
        <>
          <circle cx="15" cy="6" r="3" />
          <path d="M15 9v9M10 13h10M15 18l-4 8M15 18l5 8M9 26h6M18 26h8M22 21v5" />
        </>
      ) : null}
      {exerciseId === "peito" ? (
        <>
          <circle cx="16" cy="7" r="3" />
          <path d="M16 10v8M7 16h18M7 13v6M25 13v6M11 16l5 2 5-2M16 18l-4 8M16 18l4 8" />
        </>
      ) : null}
      {exerciseId === "ombro" ? (
        <>
          <circle cx="16" cy="8" r="3" />
          <path d="M16 11v9M9 13l7-6 7 6M8 9l2-5M24 9l-2-5M16 20l-4 7M16 20l4 7" />
        </>
      ) : null}
      {exerciseId === "triceps" ? (
        <>
          <circle cx="15" cy="7" r="3" />
          <path d="M15 10v8M9 13l6 3 7-3M22 13l3 5M25 18l-4 3M15 18l-4 8M15 18l4 8" />
        </>
      ) : null}
      {exerciseId === "biceps" ? (
        <>
          <circle cx="14" cy="7" r="3" />
          <path d="M14 10v8M8 13l6 3 5-4M19 12c4 0 5 5 1 7M20 19c-3 2-6 1-6-3M14 18l-4 8M14 18l4 8" />
        </>
      ) : null}
      {exerciseId === "pranchabaixa" ? (
        <>
          <circle cx="8" cy="15" r="3" />
          <path d="M11 15h10M21 15l5 4M5 22h23M13 15l-4 7M21 15l3 7" />
        </>
      ) : null}
      {exerciseId === "pranchadinamica" ? (
        <>
          <circle cx="8" cy="15" r="3" />
          <path d="M11 15h10M21 15l5 4M5 22h23M13 15l-4 7M20 15l6-6M24 8h4" />
        </>
      ) : null}
      {exerciseId === "pranchalateral" ? (
        <>
          <circle cx="9" cy="12" r="3" />
          <path d="M12 13l8 5M20 18l7-3M20 18l5 7M6 23h20M12 13l-4 10" />
        </>
      ) : null}
      {exerciseId === "abdominal" ? (
        <>
          <circle cx="10" cy="11" r="3" />
          <path d="M13 12h7M20 12l5 5M7 22h19M13 12l-5 10M16 22l4-5M20 17h6" />
        </>
      ) : null}
      {![
        "agachamento",
        "legpress",
        "afundo",
        "agachamentounilateral",
        "passadas",
        "elevacaopelvica",
        "panturrilha",
        "peito",
        "ombro",
        "triceps",
        "biceps",
        "pranchabaixa",
        "pranchadinamica",
        "pranchalateral",
        "abdominal"
      ].includes(exerciseId) ? (
        <>
          <circle cx="16" cy="6" r="3" />
          <path d="M16 9v9M10 13h12M16 18l-4 8M16 18l4 8" />
        </>
      ) : null}
    </svg>
  );
}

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

  function handleExampleClick(term: string) {
    onChange(term);
    setActiveIndex(0);
    setIsOpen(true);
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
      <div className={styles.heading}>
        <span>Busca rápida</span>
        <h2>Qual exercício você deseja modificar agora?</h2>
      </div>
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
        {value ? (
          <button
            aria-label="Limpar busca"
            className={styles.clearButton}
            type="button"
            onClick={() => {
              onChange("");
              setIsOpen(false);
            }}
          >
            ×
          </button>
        ) : null}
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
                <ExerciseStickIcon exerciseId={exercise.id} />
                <span>{getExerciseDisplayName(exercise)}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className={styles.examples} aria-label="Exemplos de busca">
        {exampleTerms.map((term) => (
          <button
            className={styles.exampleButton}
            key={term}
            type="button"
            onClick={() => handleExampleClick(term)}
          >
            {term}
          </button>
        ))}
      </div>
    </section>
  );
}
