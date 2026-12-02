import { useEffect, useRef, useState } from "react";
import { ProjectGallery } from "./components/gallery/ProjectGallery";
import type { Sort } from "./components/gallery/ProjectGallery";
import { Hero } from "./components/home/Hero";
import { Footer, Header } from "./components/layout/SiteChrome";
import type { Theme } from "./components/layout/SiteChrome";
import { publishedProjects, topics } from "./data/projects";
import type { Category, PublishedProject } from "./data/projects";
import { useStoredState } from "./hooks/useStoredState";
import "./styles/home.css";
import "./styles/announcement.css";
import "./styles/gallery.css";

const searchableText = (project: PublishedProject) =>
  [
    project.name,
    project.discipline,
    project.category,
    project.description,
    ...(project.topics ?? []),
  ]
    .join(" ")
    .toLowerCase();

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All Projects");
  const [sort, setSort] = useState<Sort>("number");
  const [view, setView] = useState(window.location.hash);
  const [saved, setSaved] = useStoredState<string[]>(
    "designvault:saved",
    [],
    (value): value is string[] =>
      Array.isArray(value) && value.every((item) => typeof item === "string"),
  );
  const [theme, setTheme] = useStoredState<Theme>(
    "designvault:theme",
    "light",
    (value): value is Theme => value === "light" || value === "dark",
  );
  const searchRef = useRef<HTMLInputElement>(null);
  const savedOnly = view === "#saved";
  const topic = Object.hasOwn(topics, view)
    ? topics[view as keyof typeof topics]
    : undefined;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const focusHashView = () => {
      const hash = window.location.hash;
      if (hash === "#saved" || Object.hasOwn(topics, hash)) {
        document.getElementById("explore")?.focus();
      }
    };

    const updateView = () => {
      const hash = window.location.hash;
      setView(hash);
      if (
        hash === "#saved" ||
        hash === "#explore" ||
        hash === "#collections" ||
        Object.hasOwn(topics, hash)
      ) {
        setQuery("");
        setCategory("All Projects");
      }
      focusHashView();
    };

    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      }
    };
    focusHashView();
    window.addEventListener("hashchange", updateView);
    window.addEventListener("keydown", onShortcut);
    return () => {
      window.removeEventListener("hashchange", updateView);
      window.removeEventListener("keydown", onShortcut);
    };
  }, []);

  const terms = query.toLowerCase().trim().split(/\s+/);
  const matchingProjects = publishedProjects.filter((project) => {
    if (savedOnly && !saved.includes(project.id)) return false;
    if (topic && !project.topics?.includes(topic)) return false;
    if (category !== "All Projects" && project.category !== category)
      return false;
    const text = searchableText(project);
    return terms.every((term) => text.includes(term));
  });
  matchingProjects.sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    return sort === "reverse" ? b.number - a.number : a.number - b.number;
  });

  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header
        view={view}
        savedCount={
          publishedProjects.filter((project) => saved.includes(project.id))
            .length
        }
      />
      <main id="main" tabIndex={-1}>
        <Hero
          query={query}
          onQueryChange={setQuery}
          searchRef={searchRef}
          publishedCount={publishedProjects.length}
          shortcut={
            /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘ K" : "Ctrl K"
          }
          onSearch={() => document.getElementById("explore")?.focus()}
        />
        <ProjectGallery
          projects={matchingProjects}
          title={savedOnly ? "Saved projects" : (topic ?? "The collection")}
          category={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
          saved={saved}
          savedOnly={savedOnly}
          showReservedSlots={
            !savedOnly && !topic && category === "All Projects" && !query.trim()
          }
          onBookmark={(id) =>
            setSaved((current) =>
              current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id],
            )
          }
        />
      </main>
      <Footer
        theme={theme}
        onThemeChange={() => setTheme(theme === "light" ? "dark" : "light")}
      />
    </div>
  );
}

export default App;
