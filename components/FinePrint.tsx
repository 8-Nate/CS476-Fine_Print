"use client";

import { useState, useRef } from "react";
import { QUESTIONS, STATES } from "@/lib/questions";

const field =
  "border-b border-mute px-2 py-1 text-lg text-paper " +
  "placeholder:text-mute focus:outline-none focus:border-crimson print:text-black";

export default function FinePrint() {
  const [state, setState] = useState<string>(STATES[0]);
  const [company, setCompany] = useState("");
  const [active, setActive] = useState(0);
  const mainRef = useRef<HTMLElement>(null);

  const questions: string[] = QUESTIONS[state] ?? [];

  function pick(i: number) 
  {
    setActive(i);
    document
      .getElementById(`q-${i}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function changeState(next: string) 
  {
    setState(next);
    setActive(0);
    mainRef.current?.scrollTo({ top: 0 });
  }

  return (
    <div className="flex h-dvh flex-col bg-ink text-paper print:h-auto print:bg-white print:text-black">


      {/* Title bar */}
      <header className="flex items-center justify-center gap-2 border-b-2 border-crimson bg-wine py-3 print:border-black print:bg-white">
        <h1 className="font-serif text-3xl tracking-wide">FinePrint</h1>
      </header>



      {/* Sidebar */}
      <div className="flex min-h-0 flex-1">
        <nav
          aria-label="Questions"
          className="w-64 shrink-0 overflow-y-auto border-r border-wine py-3 print:hidden">
          <ul>
            {questions.map((q, i) => (
              <li key={`${state}-${i}`}>
                <button
                  onClick={() => pick(i)}
                  className={
                    "w-full border-l-4 px-4 py-2 text-left text-base leading-snug hover:bg-panel focus-visible:outline-2 focus-visible:outline-crimson " +
                    (i === active
                      ? "border-crimson bg-panel text-paper"
                      : "border-transparent text-mute")
                  }
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Very top state/company name */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-end gap-4 border-b border-stone-600 px-6 py-3 print:border-black">
            <label className="flex flex-col text-sm text-stone-400">
              State
              <select
                value={state}
                onChange={(e) => changeState(e.target.value)}
                className={field + " bg-stone-900 print:bg-white"}>
                {STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col text-sm text-stone-400">
              Company name
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your Company Name"
                className={field + " w-64 bg-transparent"}
              />
            </label>
          </div>

          {/* Main Text Area */}
          <main
            ref={mainRef}
            className="flex-1 overflow-y-auto px-8 py-6 print:overflow-visible">
            <div className="mr-auto max-w-* space-y-10 text-left">
              {questions.map((q, i) => (
                <section key={`${state}-${i}`} id={`q-${i}`} className="scroll-mt-4">
                  <h2 className="font-serif text-xl text-amber-200 print:text-black">
                    {q}{" "}
                    <span className="whitespace-nowrap text-sm text-mute">
                      {"{ Link to Governing Law }"}
                    </span>
                  </h2>
                  <input
                    placeholder="Enter Answer Here: "
                    className={field + " w-64 bg-transparent"}
                  />

                </section>
              ))}
            </div>
          </main>



          {/* Footer */}
          <footer className="flex justify-end border-t border-stone-600 px-6 py-3 print:hidden">
            <button
              onClick={() => window.print()} 
              className="rounded border border-stone-400 px-5 py-2 text-lg hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-amber-200"
            >
              Download PDF 
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}