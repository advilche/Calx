import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import katex from "katex";
import "katex/dist/katex.min.css";
import "./style.css";
import { chapters, lessons } from "./course";

const entries = Object.entries(lessons);
function Equation({ value }) {
  return (
    <div
      className="math"
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(value, { displayMode: true }),
      }}
    />
  );
}

function Graph() {
  return (
    <svg
      viewBox="0 0 360 220"
      role="img"
      aria-label="An upward opening parabola with a tangent touching its right branch"
    >
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#cfdbeb" />
        </pattern>
      </defs>
      <rect width="360" height="220" fill="url(#grid)" />
      <path
        d="M10 180H350l-7 -4m7 4l-7 4M180 210V10l-4 7m4 -7l4 7"
        stroke="#67778b"
        fill="none"
      />
      <path
        d="M40 13 Q180 307 320 13"
        stroke="#204db1"
        strokeWidth="3.5"
        fill="none"
      />
      <path d="M170 220L335 22" stroke="#c15031" strokeWidth="2.5" />
      <path d="M260 112V180" stroke="#67778b" strokeDasharray="4 4" />
      <circle cx="260" cy="112" r="5" fill="#c15031" />
      <g fontStyle="italic" fontSize="18">
        <text x="73" y="47" fill="#204db1">
          f(x)
        </text>
        <text x="335" y="202">
          x
        </text>
        <text x="194" y="20">
          y
        </text>
      </g>
    </svg>
  );
}

function Index() {
  const [query, setQuery] = useState("");
  const matches = chapters
    .map(([name, topics], i) => ({
      name,
      i,
      topics: topics.filter((t) =>
        (name + " " + t).toLowerCase().includes(query.trim().toLowerCase()),
      ),
    }))
    .filter((c) => c.topics.length);
  return (
    <>
      <section className="hero">
        <div>
          <small>Course notes &nbsp; / &nbsp; 01</small>
          <h1>Calculus I</h1>
          <p>
            This is a compilation and simplification of notes from my own UC
            Santa Cruz classes. Some of the resources that got me through my
            degree are as follows; 
            {" "}
            <a href="https://www.youtube.com/@3blue1brown" target="_blank" rel="noreferrer">
              3Blue1Brown
            </a>
            ,{" "}
            <a href="https://tutorial.math.lamar.edu/" target="_blank" rel="noreferrer">
              Paul&apos;s Online Math Notes
            </a>
            ,{" "}
            <a href="https://neetcode.io/" target="_blank" rel="noreferrer">
              NeetCode
            </a>
            , and my wonderful tutor {" "}
            <a href="https://advilche.github.io/personalwebsite/" target="_blank" rel="norefferer">
              Adrian Vilchez
            </a>
            {" "}
            <a
              className="linkedin-link"
              href="https://www.linkedin.com/in/adrian-vilchez1"
              target="_blank"
              rel="noreferrer"
              aria-label="Adrian Vilchez on LinkedIn"
            >
              <svg className="linkedin-icon" viewBox="0 0 24 24" aria-hidden="true">
                <rect width="24" height="24" rx="3" fill="currentColor" />
                <text
                  x="4.5"
                  y="18"
                  fill="white"
                  fontFamily="Arial, sans-serif"
                  fontSize="16"
                  fontWeight="bold"
                  letterSpacing="-1"
                >
                  in
                </text>
              </svg>
            </a>
            .
          </p>
          <a className="button" href="#limits">
            Start with limits →
          </a>
        </div>
        <Graph />
      </section>
      <div className="bar">
        <h2>Course outline</h2>
        <input
          type="search"
          aria-label="Search topics"
          placeholder="Search topics…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <p className="hint">Blue links open lessons. Gray topics are planned.</p>
      {!matches.length && (
        <p>
          No matching topics.{" "}
          <button onClick={() => setQuery("")}>Clear search</button>
        </p>
      )}
      {matches.map(({ name, i, topics }) => (
        <section className="chapter" key={name}>
          <h3>
            <small>0{i + 1}</small>
            {name}
          </h3>
          <div className="topics">
            {topics.map((t) =>
              lessons[t] ? (
                <a key={t} href={"#" + lessons[t].id}>
                  {t} →
                </a>
              ) : (
                <span key={t}>{t}</span>
              ),
            )}
          </div>
        </section>
      ))}
    </>
  );
}

function Lesson({ entry: [title, n] }) {
  return (
    <article>
      <a href="#notes">← Course outline</a>
      <h1>{title}</h1>
      <p>{n.intro}</p>
      <h2>{n.question}</h2>
      <Equation value={n.formula} />
      <p>{n.steps}</p>
      <Equation value={n.work} />
      <p>{n.takeaway}</p>
      {n.scan && (
        <figure>
          <img src={n.scan.src} alt={n.scan.alt} />
          <figcaption>{n.scan.caption}</figcaption>
        </figure>
      )}
      <h2>Try it on paper</h2>
      {n.instruction && (
        <p className="practice-instruction">{n.instruction}</p>
      )}
      <ol>
        {n.practice.map((q) => (
          <li key={q}>
            <Equation value={q} />
          </li>
        ))}
      </ol>
      {n.solution && <a href={"#solutions/" + n.id}>Check problem 1 →</a>}
    </article>
  );
}

function SolutionContent({ solution }) {
  if (typeof solution === "string") {
    return <p>{solution}</p>;
  }

  return solution.map((block, index) => {
    if (block.type === "text") {
      return <p key={index}>{block.content}</p>;
    }
    if (block.type === "equation") {
      return <Equation key={index} value={block.value} />;
    }
    throw new Error(`Unsupported solution block type: ${block.type}`);
  });
}

function Solutions({ id }) {
  return (
    <article>
      <h1>Selected solutions</h1>
      <p>
        Check the first exercise from each lesson. The second is for independent
        practice.
      </p>
      {entries
        .filter(([, n]) => n.solution)
        .map(([title, n]) => (
          <details key={n.id} open={n.id === id}>
            <summary>{title} · 1</summary>
            <p>{n.instruction}</p>
            <Equation value={n.practice[0]} />
            <SolutionContent solution={n.solution} />
            <a href={"#" + n.id}>Back to lesson →</a>
          </details>
        ))}
    </article>
  );
}

function Plan() {
  const [chosen, setChosen] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("study")) || [];
    } catch {
      return [];
    }
  });
  const [failed, setFailed] = useState(false);
  function update(next) {
    setChosen(next);
    try {
      localStorage.setItem("study", JSON.stringify(next));
    } catch {
      setFailed(true);
    }
  }
  return (
    <article>
      <h1>Study plan</h1>
      <p>
        Choose lessons in the order you want to study them. Allow 20 minutes
        each.{" "}
        {failed
          ? "Storage unavailable. Keep this page open."
          : "Your selection stays in this browser."}
      </p>
      {entries.map(([title, n]) => (
        <label key={n.id}>
          <input
            type="checkbox"
            checked={chosen.includes(title)}
            onChange={(e) =>
              update(
                e.target.checked
                  ? [...chosen, title]
                  : chosen.filter((t) => t !== title),
              )
            }
          />{" "}
          {title}
        </label>
      ))}
      <h2>Your session · {chosen.length * 20} min</h2>
      {chosen.length > 0 && (
        <>
          <p>
            For each topic, spend 5 minutes reading, 10 solving and 5 checking
            your work.
          </p>
          <ol>
            {chosen
              .filter((t) => lessons[t])
              .map((t) => (
                <li key={t}>
                  <a href={"#" + lessons[t].id}>{t}</a>
                </li>
              ))}
          </ol>
          <button onClick={() => update([])}>Clear plan</button>
        </>
      )}
    </article>
  );
}

function App() {
  const [route, setRoute] = useState(location.hash.slice(1) || "notes");
  useEffect(() => {
    function navigate() {
      setRoute(location.hash.slice(1) || "notes");
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  const [page, id] = route.split("/");
  const entry = entries.find(([, n]) => n.id === page);
  return (
    <>
      <header>
        <div className="wrap bar">
          <a className="brand" href="#notes">
            <b>∫</b> Sophomore Calc
          </a>
          <nav>
            {Object.entries({
              notes: "Course notes",
              plan: "Study plan",
              solutions: "Solutions",
            }).map(([key, name]) => (
              <a
                key={key}
                aria-current={
                  (entry ? "notes" : page) === key ? "page" : undefined
                }
                href={"#" + key}
              >
                {name}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="wrap" key={route}>
        {entry ? (
          <Lesson entry={entry} />
        ) : page === "plan" ? (
          <Plan />
        ) : page === "solutions" ? (
          <Solutions id={id} />
        ) : (
          <Index />
        )}
      </main>
      <footer className="wrap">
        Calculus I &nbsp; / &nbsp; Adrian Vilchez
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
