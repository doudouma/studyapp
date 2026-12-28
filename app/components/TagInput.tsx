import { useEffect, useState, useRef, useId, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { fetchPopularTags } from "~/features/pages/api";

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
}

const MAX_SUGGESTIONS = 8;

function parseTags(input: string): string[] {
  return input
    .split(/[,，\s]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

export function TagInput({
  tags,
  onChange,
  placeholder: placeholderProp,
  maxTags = 10,
}: TagInputProps) {
  const { t, i18n } = useTranslation();
  const placeholder = placeholderProp ?? t("components.tagInput.placeholder");
  const lang = (i18n.resolvedLanguage || i18n.language || "en").split(/[-_]/)[0];
  const [input, setInput] = useState("");
  const [popularTags, setPopularTags] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  useEffect(() => {
    let cancelled = false;
    setPopularTags([]);
    fetchPopularTags(lang)
      .then((list) => {
        if (!cancelled) setPopularTags(list);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [lang]);

  useEffect(() => {
    setHighlightedIndex(-1);
  }, [input, tags.length]);

  const addTags = (raw: string) => {
    const newTags = parseTags(raw);
    if (newTags.length === 0) return;
    const existing = new Set(tags);
    const unique = newTags.filter((t) => !existing.has(t));
    if (unique.length > 0) {
      onChange([...tags, ...unique].slice(0, maxTags));
    }
  };

  const removeTag = (index: number) => {
    onChange(tags.filter((_, i) => i !== index));
  };

  const selectedLower = new Set(tags.map((tag) => tag.toLowerCase()));
  const query = input.trim().toLowerCase();
  const matches =
    tags.length < maxTags
      ? popularTags
          .filter((tag) => !selectedLower.has(tag.toLowerCase()))
          .filter((tag) => !query || tag.toLowerCase().includes(query))
          .sort((a, b) => {
            if (!query) return 0;
            const aPrefix = a.toLowerCase().startsWith(query) ? 0 : 1;
            const bPrefix = b.toLowerCase().startsWith(query) ? 0 : 1;
            return aPrefix - bPrefix;
          })
          .slice(0, MAX_SUGGESTIONS)
      : [];
  const showSuggestions = open && matches.length > 0;

  const addSuggestion = (tag: string) => {
    if (tags.length >= maxTags) return;
    if (selectedLower.has(tag.toLowerCase())) return;
    onChange([...tags, tag].slice(0, maxTags));
    setInput("");
    setHighlightedIndex(-1);
    inputRef.current?.focus();
    setOpen(true);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;

    if (e.key === "ArrowDown") {
      if (matches.length === 0) return;
      e.preventDefault();
      setOpen(true);
      setHighlightedIndex((prev) => (prev < matches.length - 1 ? prev + 1 : 0));
      return;
    }
    if (e.key === "ArrowUp") {
      if (matches.length === 0) return;
      e.preventDefault();
      setOpen(true);
      setHighlightedIndex((prev) => (prev <= 0 ? matches.length - 1 : prev - 1));
      return;
    }
    if (e.key === "Escape") {
      if (showSuggestions) {
        e.preventDefault();
        setOpen(false);
        setHighlightedIndex(-1);
      }
      return;
    }
    if (e.key === "Tab") {
      if (showSuggestions && highlightedIndex >= 0 && matches[highlightedIndex]) {
        e.preventDefault();
        addSuggestion(matches[highlightedIndex]);
      }
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (showSuggestions && highlightedIndex >= 0 && matches[highlightedIndex]) {
        addSuggestion(matches[highlightedIndex]);
      } else {
        addTags(input);
        setInput("");
      }
      return;
    }
    if (e.key === "," || e.key === "，") {
      e.preventDefault();
      addTags(input);
      setInput("");
      return;
    }
    if (e.key === "Backspace" && input === "" && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  };

  const handleBlur = () => {
    setOpen(false);
    setHighlightedIndex(-1);
    if (input.trim()) {
      addTags(input);
      setInput("");
    }
  };

  return (
    <div className="relative w-full">
      <div
        className="flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-lg border-2 border-input bg-transparent px-2 py-1.5 transition-colors focus-within:border-secondary focus-within:ring-3 focus-within:ring-secondary/30 dark:bg-input/20 cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        {tags.map((tag, i) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md bg-primary/20 px-2 py-0.5 text-xs font-semibold text-primary"
          >
            {tag}
            <button
              type="button"
              className="rounded-sm hover:bg-primary/30 transition-colors text-primary/70"
              onClick={(e) => {
                e.stopPropagation();
                removeTag(i);
              }}
            >
              <X className="size-3" />
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          className="flex-1 min-w-[80px] bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          placeholder={tags.length === 0 ? placeholder : ""}
          value={input}
          role="combobox"
          aria-expanded={showSuggestions}
          aria-controls={showSuggestions ? listboxId : undefined}
          aria-activedescendant={
            showSuggestions && highlightedIndex >= 0
              ? `${listboxId}-${highlightedIndex}`
              : undefined
          }
          onChange={(e) => {
            setInput(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
        />
      </div>

      {showSuggestions && (
        <div className="absolute left-0 right-0 z-50 mt-1 max-h-64 overflow-y-auto rounded-lg border border-input bg-background p-1 shadow-lg">
          {!input.trim() && (
            <div className="px-2 py-1 text-[11px] text-muted-foreground">
              {t("components.tagInput.popular")}
            </div>
          )}
          <div
            id={listboxId}
            role="listbox"
            aria-label={t("components.tagInput.suggestions")}
          >
            {matches.map((tag, i) => (
              <button
                key={tag}
                id={`${listboxId}-${i}`}
                type="button"
                role="option"
                tabIndex={-1}
                aria-selected={i === highlightedIndex}
                className={`flex w-full items-center rounded-md px-2 py-1.5 text-left text-sm transition-colors cursor-pointer ${
                  i === highlightedIndex
                    ? "bg-secondary/20 text-foreground"
                    : "text-muted-foreground hover:bg-secondary/10 hover:text-foreground"
                }`}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setHighlightedIndex(i)}
                onClick={(e) => {
                  e.stopPropagation();
                  addSuggestion(tag);
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
