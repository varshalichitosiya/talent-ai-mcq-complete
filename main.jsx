import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import questions from "./data/questions";

function McqModule() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const question = questions[current];
  const score = useMemo(
    () => questions.reduce((total, q, i) => total + (answers[i] === q.answer ? 1 : 0), 0),
    [answers]
  );

  const selectAnswer = (option) => {
    if (!submitted) setAnswers((prev) => ({ ...prev, [current]: option }));
  };

  const reset = () => {
    setStarted(false);
    setCurrent(0);
    setAnswers({});
    setSubmitted(false);
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-violet-900 to-fuchsia-700 p-5 sm:p-8">
        <div className="mx-auto flex min-h-[calc(100vh-40px)] max-w-6xl items-center justify-center">
          <div className="grid w-full overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-16">
              <div className="mb-8 inline-flex items-center gap-3 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-violet-700">T</span>
                Talent AI
              </div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-fuchsia-200">AI Talent Assessment</p>
              <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl">
                Test your skills with a smart MCQ assessment.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
                A reusable assessment module designed to fit inside a Talent AI application.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  ["12", "Questions"],
                  ["15", "Minutes"],
                  ["Auto", "Score"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center">
                    <div className="text-xl font-black text-white">{value}</div>
                    <div className="mt-1 text-xs text-white/60">{label}</div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setStarted(true)}
                className="mt-9 rounded-2xl bg-white px-7 py-4 font-bold text-violet-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-fuchsia-50"
              >
                Start Assessment →
              </button>
            </div>
            <div className="hidden items-center justify-center bg-white/5 p-10 lg:flex">
              <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">Preview</span>
                  <span className="text-sm font-semibold text-slate-400">Question 1 / {questions.length}</span>
                </div>
                <h2 className="mt-7 text-xl font-extrabold text-slate-900">{questions[0].question}</h2>
                <div className="mt-6 space-y-3">
                  {questions[0].options.slice(0, 3).map((option, i) => (
                    <div key={option} className="rounded-2xl border border-slate-200 p-4 text-sm font-semibold text-slate-700">
                      <span className="mr-3 inline-grid h-7 w-7 place-items-center rounded-lg bg-violet-100 text-violet-700">
                        {String.fromCharCode(65 + i)}
                      </span>
                      {option}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen bg-slate-950 p-5 sm:p-8">
        <div className="mx-auto flex min-h-[calc(100vh-40px)] max-w-3xl items-center justify-center">
          <div className="w-full rounded-3xl border border-white/10 bg-white p-8 text-center shadow-2xl sm:p-12">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-500 text-3xl font-black text-white shadow-lg">
              {percentage}%
            </div>
            <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-violet-600">Assessment Complete</p>
            <h1 className="mt-2 text-4xl font-black text-slate-900">Great job! 🎉</h1>
            <p className="mx-auto mt-3 max-w-lg text-slate-500">
              You scored <strong className="text-slate-800">{score}</strong> out of <strong className="text-slate-800">{questions.length}</strong>.
            </p>
            <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-4">
              <div className="rounded-2xl bg-violet-50 p-5">
                <div className="text-2xl font-black text-violet-700">{score}</div>
                <div className="text-sm text-slate-500">Correct</div>
              </div>
              <div className="rounded-2xl bg-fuchsia-50 p-5">
                <div className="text-2xl font-black text-fuchsia-700">{questions.length - score}</div>
                <div className="text-sm text-slate-500">Incorrect</div>
              </div>
            </div>
            <button onClick={reset} className="mt-8 rounded-2xl bg-slate-900 px-7 py-4 font-bold text-white hover:bg-violet-700">
              Retake Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50 to-fuchsia-50 p-4 sm:p-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 flex items-center justify-between rounded-2xl border border-white bg-white/80 px-5 py-4 shadow-sm backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 font-black text-white">T</div>
            <div>
              <div className="font-black text-slate-900">Talent AI</div>
              <div className="text-xs text-slate-500">MCQ Assessment</div>
            </div>
          </div>
          <div className="text-sm font-bold text-slate-500">{current + 1} / {questions.length}</div>
        </header>

        <div className="mb-6 h-3 overflow-hidden rounded-full bg-white shadow-inner">
          <div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <main className="rounded-3xl border border-white bg-white/90 p-5 shadow-xl backdrop-blur sm:p-9">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">{question.category}</span>
            <span className="rounded-full bg-fuchsia-100 px-3 py-1 text-xs font-bold text-fuchsia-700">{question.difficulty}</span>
          </div>

          <h1 className="mt-6 text-2xl font-black leading-tight text-slate-900 sm:text-3xl">{question.question}</h1>

          <div className="mt-7 grid gap-4">
            {question.options.map((option, index) => {
              const selected = answers[current] === option;
              return (
                <button
                  key={option}
                  onClick={() => selectAnswer(option)}
                  className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left font-semibold transition ${
                    selected
                      ? "border-violet-600 bg-violet-50 text-violet-800 ring-2 ring-violet-200"
                      : "border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-50/50"
                  }`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-black ${
                    selected ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500 group-hover:bg-violet-100 group-hover:text-violet-700"
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <button
              disabled={current === 0}
              onClick={() => setCurrent((v) => v - 1)}
              className="rounded-2xl border border-slate-200 px-6 py-3 font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-50"
            >
              ← Previous
            </button>
            {current === questions.length - 1 ? (
              <button
                onClick={() => setSubmitted(true)}
                className="rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-7 py-3 font-bold text-white shadow-lg hover:opacity-90"
              >
                Submit Assessment ✓
              </button>
            ) : (
              <button
                onClick={() => setCurrent((v) => v + 1)}
                className="rounded-2xl bg-slate-900 px-7 py-3 font-bold text-white hover:bg-violet-700"
              >
                Next →
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return <McqModule />;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);