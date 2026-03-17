"use client";

import { useState } from "react";
import { Renderer, JSONUIProvider } from "@json-render/react";
import { registry } from "../lib/registry";
import { scenarios } from "../lib/specs";

export default function JsonRenderDemo() {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const [showSpec, setShowSpec] = useState(false);

  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white text-sm font-bold">J</span>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">json-render</p>
              <p className="text-xs text-gray-500">Generative UI Framework</p>
            </div>
          </div>
          <a
            href="https://json-render.dev/docs/quick-start"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-indigo-600 font-medium hover:underline"
          >
            View Docs →
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            The Generative UI Framework
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            AI generates JSON constrained to your catalog. Your components render the result — safely, predictably, on any platform.
          </p>
        </div>

        {/* Prompt simulator */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-8">
          <div className="bg-gray-900 px-5 py-3 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-2 text-gray-400 text-xs font-mono">AI Prompt</span>
          </div>
          <div className="p-5 border-b border-gray-100 bg-gray-50">
            <p className="text-sm font-mono text-indigo-700 italic">
              &quot;{active.prompt}&quot;
            </p>
          </div>

          {/* Scenario tabs */}
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {scenarios.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveId(s.id)}
                className={[
                  "px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
                  s.id === activeId
                    ? "border-indigo-600 text-indigo-600 bg-white"
                    : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50",
                ].join(" ")}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Split view */}
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
            {/* Rendered UI */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Rendered Output</p>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Live</span>
              </div>
              <JSONUIProvider registry={registry}>
                <Renderer spec={active.spec} registry={registry} />
              </JSONUIProvider>
            </div>

            {/* JSON Spec */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between px-6 pt-6 pb-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">JSON Spec</p>
                <button
                  onClick={() => setShowSpec(!showSpec)}
                  className="text-xs text-indigo-600 font-medium hover:underline"
                >
                  {showSpec ? "Hide" : "Show"} full spec
                </button>
              </div>
              <div className="px-6 pb-6 flex-1 overflow-auto">
                <pre className="text-xs font-mono bg-gray-900 text-gray-100 rounded-xl p-4 overflow-auto leading-relaxed max-h-[600px]">
                  {showSpec
                    ? JSON.stringify(active.spec, null, 2)
                    : JSON.stringify({ root: active.spec.root, "elements (count)": Object.keys(active.spec.elements ?? {}).length, components: [...new Set(Object.values(active.spec.elements ?? {}).map((e: { type: string }) => e.type))].sort() }, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* How it works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {[
            {
              step: "1",
              title: "Define a Catalog",
              description: "Declare which components and actions AI is allowed to use. Each component gets a Zod schema for type-safe props.",
              color: "bg-indigo-50 border-indigo-200",
              num: "text-indigo-600",
            },
            {
              step: "2",
              title: "AI Generates JSON",
              description: "A language model produces a spec constrained to your catalog. No arbitrary code — just predictable, validated JSON.",
              color: "bg-purple-50 border-purple-200",
              num: "text-purple-600",
            },
            {
              step: "3",
              title: "Render Natively",
              description: "Your components receive the JSON props and render the result. Works with React, Vue, Svelte, React Native, and more.",
              color: "bg-emerald-50 border-emerald-200",
              num: "text-emerald-600",
            },
          ].map((item) => (
            <div key={item.step} className={`rounded-xl border p-5 ${item.color}`}>
              <div className={`text-3xl font-black mb-2 ${item.num}`}>{item.step}</div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Code snippet */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-700">Quick Start</p>
            <p className="text-xs text-gray-400 mt-0.5">Get a catalog + renderer running in minutes</p>
          </div>
          <div className="p-6">
            <pre className="text-xs font-mono bg-gray-900 text-gray-100 rounded-xl p-5 overflow-auto leading-relaxed">{`import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { defineRegistry, Renderer } from "@json-render/react";
import { z } from "zod";

// 1. Define your catalog (what AI can generate)
const catalog = defineCatalog(schema, {
  components: {
    Card: {
      props: z.object({ title: z.string() }),
      description: "A card container",
    },
    Metric: {
      props: z.object({
        label: z.string(),
        value: z.string(),
        trend: z.enum(["up", "down", "neutral"]),
      }),
      description: "Display a KPI metric",
    },
  },
  actions: {},
});

// 2. Wire up your React components
const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) => (
      <div className="card"><h3>{props.title}</h3>{children}</div>
    ),
    Metric: ({ props }) => (
      <div><p>{props.label}</p><p>{props.value}</p></div>
    ),
  },
});

// 3. Render AI-generated specs
export default function App({ spec }) {
  return <Renderer spec={spec} registry={registry} />;
}`}</pre>
          </div>
        </div>

        <footer className="text-center mt-10 text-xs text-gray-400">
          Built with{" "}
          <a href="https://json-render.dev" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">
            json-render
          </a>{" "}
          · A{" "}
          <a href="https://github.com/vercel-labs/json-render" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">
            Vercel Labs
          </a>{" "}
          project
        </footer>
      </main>
    </div>
  );
}
