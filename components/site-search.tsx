"use client";

import { useId, useMemo, useState } from "react";
import { ArrowRightIcon, CloseIcon, SearchIcon } from "@/components/icons";
import { useModalDialog } from "@/components/use-modal-dialog";
import { openContact, scrollToId, showMenuCategory } from "@/lib/client";
import { breakfastDishes, formatPrice, menu, navLinks, signatureDishes, site } from "@/lib/site";

type Entry = {
  key: string;
  group: "Sections" | "Dishes" | "Menu" | "Visit";
  title: string;
  meta?: string;
  haystack: string;
  run: () => void;
};

function buildIndex(): Entry[] {
  const entries: Entry[] = [];
  for (const l of navLinks) {
    entries.push({
      key: `s-${l.id}`,
      group: "Sections",
      title: l.label,
      haystack: l.label,
      run: () => scrollToId(l.id),
    });
  }
  for (const d of signatureDishes) {
    entries.push({
      key: `d-${d.id}`,
      group: "Dishes",
      title: d.name,
      meta: d.price ? formatPrice(d.price) : d.note,
      haystack: `${d.name} ${d.description}`,
      run: () => {
        scrollToId("dishes");
        window.dispatchEvent(new CustomEvent("lucknowi:dish", { detail: { id: d.id } }));
      },
    });
  }
  for (const d of breakfastDishes) {
    entries.push({
      key: `b-${d.id}`,
      group: "Dishes",
      title: d.name,
      meta: "Thu to Sat breakfast",
      haystack: `${d.name} ${d.description} breakfast`,
      run: () => scrollToId("breakfast"),
    });
  }
  for (const c of menu) {
    for (const item of c.items) {
      entries.push({
        key: `m-${c.id}-${item.name}`,
        group: "Menu",
        title: item.name,
        meta: `${c.subtitle} · ${item.price ? formatPrice(item.price) : (item.detail ?? "")}`,
        haystack: `${item.name} ${c.title} ${c.subtitle} ${item.detail ?? ""}`,
        run: () => showMenuCategory(c.id, item.name),
      });
    }
  }
  entries.push(
    {
      key: "v-hours",
      group: "Visit",
      title: "Opening hours",
      meta: site.hours[0].time,
      haystack: "hours opening time open close when breakfast timing",
      run: () => scrollToId("visit"),
    },
    {
      key: "v-address",
      group: "Visit",
      title: "Address and directions",
      meta: site.address.full,
      haystack: `address location directions map ${site.address.full}`,
      run: () => scrollToId("visit"),
    },
    {
      key: "v-book",
      group: "Visit",
      title: "Book a table",
      meta: "Reservation request",
      haystack: "book reserve reservation table booking",
      run: () => openContact("reservation"),
    },
    {
      key: "v-event",
      group: "Visit",
      title: "Group meals and events",
      meta: "Plan with our team",
      haystack: "event party group birthday office catering",
      run: () => openContact("event"),
    },
  );
  return entries;
}

const index = buildIndex();

const normalize = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s]/g, "");

type Props = { open: boolean; onClose: () => void };

export function SiteSearch({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };
  const ref = useModalDialog(open, handleClose);
  const listId = useId();

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return index.filter((e) => e.group === "Sections" || e.key === "v-book");
    const terms = q.split(/\s+/);
    return index
      .map((e) => {
        const hay = normalize(e.haystack);
        const title = normalize(e.title);
        if (!terms.every((t) => hay.includes(t))) return null;
        const score = (title.startsWith(terms[0]) ? 0 : 1) + (title.includes(q) ? 0 : 1);
        return { e, score };
      })
      .filter((r): r is { e: Entry; score: number } => r !== null)
      .sort((a, b) => a.score - b.score)
      .slice(0, 12)
      .map((r) => r.e);
  }, [query]);

  const choose = (entry: Entry) => {
    ref.current?.close();
    requestAnimationFrame(() => entry.run());
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      choose(results[activeIndex]);
    }
  };

  const safeIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));
  return (
    <dialog
      ref={ref}
      aria-label="Search Lucknowi"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      className="mx-auto mt-[10vh] w-[calc(100%-2*var(--gutter))] max-w-xl bg-linen p-0 text-onyx shadow-2xl backdrop:bg-onyx/70 motion-safe:open:animate-[rise-in_0.25s_var(--ease-out-quart)]"
    >
      <div className="flex items-center gap-3 border-b border-border px-5">
        <SearchIcon className="size-5 shrink-0 text-ink-muted" />
        <label htmlFor={`${listId}-input`} className="sr-only">
          Search dishes, menu items and sections
        </label>
        <input
          id={`${listId}-input`}
          type="search"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={results[safeIndex] ? `${listId}-${safeIndex}` : undefined}
          autoComplete="off"
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search dishes, kebabs, hours…"
          className="h-16 w-full min-w-0 bg-transparent text-lg outline-none placeholder:text-ink-muted/80 [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="-mr-2 flex size-11 shrink-0 items-center justify-center text-ink-muted transition-colors hover:text-onyx"
          aria-label="Close search"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      <ul id={listId} role="listbox" aria-label="Results" className="max-h-[min(60vh,28rem)] overflow-y-auto py-2">
        {results.length === 0 && (
          <li className="px-5 py-8 text-center text-ink-muted" role="presentation">
            Nothing matches “{query}”. Try a dish name such as nihari or kebab.
          </li>
        )}
        {results.map((r, i) => {
          const showGroup = i === 0 || r.group !== results[i - 1].group;
          const isActive = i === safeIndex;
          return (
            <li key={r.key} role="presentation">
              {showGroup && (
                <p className="label-caps px-5 pt-4 pb-2 text-ink-muted" aria-hidden="true">
                  {r.group}
                </p>
              )}
              <div
                id={`${listId}-${i}`}
                role="option"
                aria-selected={isActive}
                onMouseMove={() => setActiveIndex(i)}
                onClick={() => choose(r)}
                className={`mx-2 flex cursor-pointer items-center justify-between gap-4 rounded-control px-3 py-3 ${
                  isActive ? "bg-espresso text-linen" : ""
                }`}
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium">{r.title}</span>
                  {r.meta && (
                    <span className={`block truncate text-sm ${isActive ? "text-linen/75" : "text-ink-muted"}`}>
                      {r.meta}
                    </span>
                  )}
                </span>
                <ArrowRightIcon className={`size-4 shrink-0 ${isActive ? "" : "opacity-0"}`} />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="hidden border-t border-border px-5 py-3 text-xs text-ink-muted sm:block">
        Use ↑ ↓ to move, Enter to open, Esc to close.
      </p>
    </dialog>
  );
}
