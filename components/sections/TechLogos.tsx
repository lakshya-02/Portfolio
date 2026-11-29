import { load, type PieceName } from "ascii.rest";
import styles from "@/app/home.module.css";

// GitHub language name -> ascii.rest piece.
const pieces: Record<string, PieceName> = {
  "C#": "csharp", "C++": "cpp", C: "c", Python: "python", JavaScript: "javascript",
  TypeScript: "typescript", Java: "java", HTML: "html", CSS: "css", Go: "go",
  Rust: "rust", Kotlin: "kotlin", Swift: "swift", PHP: "php", Ruby: "ruby", Dart: "dart", Lua: "lua",
};

interface LanguageShare { name: string; percentage: number }

// Server component: the piece's first frame is plain text, so no client JS or animation is shipped.
async function logo(piece: PieceName): Promise<string | null> {
  try {
    const mod = await load[piece]();
    const make = mod.default as (options: object) => (t: number) => string;
    return make({ shine: 0 })(0).trimEnd();
  } catch {
    return null;
  }
}

export async function TechLogos({ languages }: { languages: LanguageShare[] }) {
  const supported = languages.filter(({ name }) => Object.hasOwn(pieces, name));
  const top = supported.slice(0, 4);
  const preferred = supported.find(({ name }) => name === "C++" || name === "Python");
  if (preferred && !top.includes(preferred)) top[3] = preferred;
  const entries = (await Promise.all(top.map(async (language) => ({
    ...language,
    art: await logo(pieces[language.name]),
  })))).filter(({ art }) => art);
  if (entries.length === 0) return null;

  return (
    <>
      <h3 className={styles.subhead}>Languages on GitHub</h3>
      <ul className={styles.logos} aria-label="Languages on GitHub">
        {entries.map(({ name, percentage, art }) => (
          <li key={name}>
            <figure>
              <div aria-hidden="true" className={styles.logoArt}><pre className={styles.asciiLogo}>{art}</pre></div>
              <figcaption>{name}<small>{percentage.toFixed(1)}%</small></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
