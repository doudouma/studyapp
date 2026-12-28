import { useEffect, useState, useRef, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { fetchPopularTags } from "~/features/pages/api";

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
}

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
  const { t } = useTranslation();
  const placeholder = placeholderProp ?? t("components.tagInput.placeholder");
  const [input, setInput] = useState("");
  const [popularTags, setPopularTags] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetchPopularTags()
      .then((list) => {
        if (!cancelled) setPopularTags(list);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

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

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === "," || e.key === "，") {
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
    if (input.trim()) {
      addTags(input);
      setInput("");
    }
  };

  const selectedLower = new Set(tags.map((tag) => tag.toLowerCase()));
  const quickTags =
    tags.length < maxTags
      ? popularTags.filter((tag) => !selectedLower.has(tag.toLowerCase())).slice(0, 20)
      : [];

  const addQuickTag = (tag: string) => {
    if (tags.length >= maxTags) return;
    if (selectedLower.has(tag.toLowerCase())) return;
    onChange([...tags, tag].slice(0, maxTags));
    inputRef.current?.focus();
  };

  return (
    <div className="w-full">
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
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
        />
      </div>

      {quickTags.length > 0 && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-muted-foreground">
            {t("components.tagInput.popular")}
          </span>
          {quickTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className="rounded-md border border-input bg-transparent px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:border-secondary hover:bg-secondary/10 hover:text-foreground cursor-pointer"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                addQuickTag(tag);
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
