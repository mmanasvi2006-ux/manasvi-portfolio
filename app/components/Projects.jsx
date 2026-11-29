import { useState, useRef, useEffect } from "react";
import { Reveal } from "./shared";
import { asciiOrchidText } from "./Ornaments";

/* ---------- virtual filesystem ---------- */

const ABOUT = `manasvi mathur · cs '28 · unf
vr research assistant · photographer · builder of small visual things.
type 'ls projects' to see what I've been working on.`;

const PROJECTS_FS = {
  "icu-datathon": {
    "README.md": `ICU Clinical Decision Support Model
==================================
winner · Mayo Clinic Datathon · spring 2026

a predictive model built on vital signs and lab values from the
MIMIC intensive care unit dataset, with the Claude and Gemini APIs
integrated for natural-language interpretation of clinical signals.

built with a 7-person team. the award covers publication fees
for the paper that comes out of it.`,
    "stack.txt": "python, claude api, gemini api, mimic",
    "meta.txt": `won · spring 2026 · team of 7
role: modeling + llm integration`,
  },
  "vr-hand-remap": {
    "README.md": `VR Hand-Remapping Study
=======================
ViperLab · University of North Florida · PI: Dr. Brett Benda

unity scenes for a VR study on perceptual thresholds in
hand-remapping rehabilitation tasks: how far can a virtual hand
drift from your real one before you notice?

ran in-person sessions for 24 participants. data collection is
done; the team plans to submit a paper and poster to VR conferences.`,
    "stack.txt": "unity, vr",
    "meta.txt": `ongoing · 2026 · viperlab, unf
role: scene building + study sessions + analysis`,
  },
  "eye-rx-entry": {
    "README.md": `Eye Prescription Entry
======================
HCI Lab · University of West Florida · summer 2025

led a project comparing three ways to enter eye prescriptions:
full typing, dropdown menus, and numeric shorthand. measured entry
time and error rate per method to find the fastest, most accurate
way to record patient data.

part of a lab effort on faster, more accurate medical data entry.`,
    "stack.txt": "c, c++, javascript",
    "meta.txt": `summer 2025 · uwf hci lab
role: project lead`,
  },
  folio: {
    "README.md": `folio
=====
the site you're on. draggable polaroids, a custom cursor,
and this shell. designed and built by me.

type 'cd ..' to go back.`,
    "stack.txt": "next.js, react, vercel",
    "meta.txt": `live · 2026 · solo
role: design + dev`,
  },
};

const HELP_TEXT = `available commands:
  ls            list files in current directory
  cd <dir>      change directory  ('cd ..' to go up, 'cd' for home)
  cat <file>    print a file
  pwd           print working directory
  clear         clear the screen
  help          show this message

try: cd projects && ls && cat icu-datathon/README.md`;

/* ---------- fs helpers ---------- */

function displayPath(cwd) {
  return cwd.length === 0 ? "~" : "~/" + cwd.join("/");
}

function dirContents(cwd) {
  if (cwd.length === 0) return ["about.txt", "orchid.txt", "projects/"];
  if (cwd.length === 1 && cwd[0] === "projects")
    return Object.keys(PROJECTS_FS).map((n) => n + "/");
  if (cwd.length === 2 && cwd[0] === "projects" && PROJECTS_FS[cwd[1]])
    return Object.keys(PROJECTS_FS[cwd[1]]);
  return null;
}

function readFile(cwd, name) {
  if (cwd.length === 0 && name === "about.txt") return ABOUT;
  if (cwd.length === 0 && name === "orchid.txt") return asciiOrchidText(56, 26, "single");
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
          things i'm<br />working on
        </Reveal>
        <Reveal delay={200} className="projects-sub">
          type 'ls' to begin
        </Reveal>
      </div>

      <div className="sh-wrap">
        <Shell />
      </div>
    </section>
  );
}
