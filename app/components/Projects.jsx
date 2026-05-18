import { useState, useRef, useEffect } from "react";
import { Reveal } from "./shared";

/* ---------- virtual filesystem ---------- */

const ABOUT = `manasvi mathur · cs '27 · unf
photographer · builder of small visual things.
this folio is one of them. type 'ls projects' to see the rest.`;

const PROJECTS_FS = {
  petalpress: {
    "README.md": `PetalPress
==========
a self-hosted journaling CMS for film photographers — uploads
contact sheets, auto-arranges them into editorial spreads, and
lets you publish a clean public site in one click.

why? because journals deserve typesetting.`,
    "stack.txt": "next.js, postgres, tailwind, sharp, s3",
    "meta.txt": `shipped · 2025 · solo
role: design + dev`,
  },
  loop: {
    "README.md": `Loop
====
a real-time study room for UNF CS students — pomodoro timers
sync across friends, presence avatars show who's locked in,
and a shared queue of lo-fi sets keeps the vibe consistent.

manifesto: study alone, together. no algorithm, no feed.
just timers, friends, and ~vibes.`,
    "stack.txt": "react, ws, redis, supabase, framer",
    "meta.txt": `in development · 2026 · 2 collaborators
role: frontend + design`,
  },
  atlas: {
    "README.md": `Atlas of Small Things
=====================
a computer-vision side project that catalogs the textures I
shoot (lace, peeling paint, tile, shadow) and lets me search
my own archive by visual mood. trained on ~3k of my own photos.

the model learned my taste before I did.`,
    "stack.txt": "python, pytorch, clip, fastapi, next.js",
    "meta.txt": `personal · 2024–25 · weekend project
role: everything`,
  },
};

const HELP_TEXT = `available commands:
  ls            list files in current directory
  cd <dir>      change directory  ('cd ..' to go up, 'cd' for home)
  cat <file>    print a file
  pwd           print working directory
  clear         clear the screen
  help          show this message

try: cd projects && ls && cat petalpress/README.md`;

/* ---------- fs helpers ---------- */

function displayPath(cwd) {
  return cwd.length === 0 ? "~" : "~/" + cwd.join("/");
}

function dirContents(cwd) {
  if (cwd.length === 0) return ["about.txt", "projects/"];
  if (cwd.length === 1 && cwd[0] === "projects")
    return Object.keys(PROJECTS_FS).map((n) => n + "/");
  if (cwd.length === 2 && cwd[0] === "projects" && PROJECTS_FS[cwd[1]])
    return Object.keys(PROJECTS_FS[cwd[1]]);
  return null;
}

function readFile(cwd, name) {
  if (cwd.length === 0 && name === "about.txt") return ABOUT;
  if (cwd.length === 2 && cwd[0] === "projects" && PROJECTS_FS[cwd[1]])
    return PROJECTS_FS[cwd[1]][name];
  return undefined;
}

function resolveDir(cwd, target) {
  // returns new cwd array or null if invalid
  if (!target || target === "~") return [];
  if (target === ".") return cwd;
  if (target === "..") return cwd.slice(0, -1);

  // strip trailing slash
  const clean = target.replace(/\/+$/, "");

  // disallow absolute or weird paths beyond what we support
  const parts = clean.split("/").filter(Boolean);
  let next = [...cwd];
  for (const part of parts) {
    if (part === "..") next = next.slice(0, -1);
    else if (part === ".") continue;
    else next = [...next, part];
  }
  // validate
  if (dirContents(next) === null) return null;
  return next;
}

/* ---------- terminal component ---------- */

const BANNER = [
  "folio shell · v1.0",
  "type 'help' for a list of commands. start with 'ls'.",
  "",
];

function Line({ kind, children }) {
  return <div className={`sh-${kind}`}>{children || " "}</div>;
}

function Prompt({ cwd }) {
  return (
    <>
      <span className="sh-user">manasvi@unf</span>
      <span className="sh-sep">:</span>
      <span className="sh-cwd">{displayPath(cwd)}</span>
      <span className="sh-sep">$ </span>
    </>
  );
}

function Shell() {
  const [cwd, setCwd] = useState([]);
  const [history, setHistory] = useState(() =>
    BANNER.map((line) => ({ kind: "out", text: line }))
  );
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  function push(...lines) {
    setHistory((h) => [...h, ...lines]);
  }

  function run(raw) {
    const line = raw.trim();
    // echo the prompt + command into history first
    push({ kind: "echo", cwd, text: raw });

    if (!line) return;

    const [cmd, ...args] = line.split(/\s+/);

    switch (cmd) {
      case "help":
        HELP_TEXT.split("\n").forEach((l) => push({ kind: "out", text: l }));
        return;
      case "clear":
        setHistory([]);
        return;
      case "pwd":
        push({ kind: "out", text: displayPath(cwd) });
        return;
      case "ls": {
        const target = args[0] ? resolveDir(cwd, args[0]) : cwd;
        if (target === null) {
          push({ kind: "err", text: `ls: ${args[0]}: not a directory` });
          return;
        }
        const entries = dirContents(target);
        if (!entries) {
          push({ kind: "err", text: `ls: not a directory` });
          return;
        }
        push({ kind: "out", text: entries.join("   ") });
        return;
      }
      case "cd": {
        if (args.length === 0) {
          setCwd([]);
          return;
        }
        const next = resolveDir(cwd, args[0]);
        if (next === null) {
          push({ kind: "err", text: `cd: no such directory: ${args[0]}` });
          return;
        }
        setCwd(next);
        return;
      }
      case "cat": {
        if (!args[0]) {
          push({ kind: "err", text: "cat: missing file operand" });
          return;
        }
        // cat can take path/file
        const segs = args[0].split("/");
        const fname = segs.pop();
        const dir = segs.length ? resolveDir(cwd, segs.join("/")) : cwd;
        if (dir === null) {
          push({ kind: "err", text: `cat: ${args[0]}: no such file or directory` });
          return;
        }
        const content = readFile(dir, fname);
        if (content === undefined) {
          push({ kind: "err", text: `cat: ${args[0]}: no such file` });
          return;
        }
        content.split("\n").forEach((l) => push({ kind: "file", text: l }));
        return;
      }
      default:
        push({ kind: "err", text: `command not found: ${cmd}  (try 'help')` });
    }
  }

  function onKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      const val = input;
      setInput("");
      if (val.trim()) {
        setCmdHistory((h) => [...h, val]);
        setHistIdx(-1);
      }
      run(val);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!cmdHistory.length) return;
      const next = histIdx < 0 ? cmdHistory.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx < 0) return;
      const next = histIdx + 1;
      if (next >= cmdHistory.length) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(next);
        setInput(cmdHistory[next]);
      }
    }
  }

  return (
    <div
      className="terminal sh-terminal"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="terminal-bar">
        <div className="dots">
          <span className="dot"></span>
          <span className="dot b"></span>
          <span className="dot c"></span>
        </div>
        <div className="title">folio · shell</div>
        <div className="idx">★ ~/projects</div>
      </div>
      <div className="sh-body" ref={scrollRef}>
        {history.map((h, i) => {
          if (h.kind === "echo") {
            return (
              <div key={i} className="sh-line">
                <Prompt cwd={h.cwd} />
                <span className="sh-cmd">{h.text}</span>
              </div>
            );
          }
          return <Line key={i} kind={h.kind}>{h.text}</Line>;
        })}
        <div className="sh-line">
          <Prompt cwd={cwd} />
          <input
            ref={inputRef}
            className="sh-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="terminal input"
          />
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="projects-head">
        <Reveal className="projects-script">projects,</Reveal>
        <Reveal delay={100} className="projects-title">
          things i've<br />built lately
        </Reveal>
        <Reveal delay={200} className="projects-sub">
          poke around · <br/>
          ★ type 'ls' to begin ★
        </Reveal>
      </div>

      <div className="sh-wrap">
        <Shell />
      </div>
    </section>
  );
}
