"use client";

import { useState, useRef } from "react";
import { Renderer, JSONUIProvider } from "@json-render/react";
import { registry } from "../lib/registry";
import { catalog } from "../lib/catalog";
import { PocketBaseManager } from "../lib/components";
import type { Spec } from "@json-render/react";
import Link from "next/link";

// Demo spec for each component
const componentDemos: {
  name: string;
  description: string;
  spec: Spec;
  props: Record<string, unknown>;
}[] = [
  {
    name: "Stack",
    description: "A flex container for layout",
    props: { direction: "row", gap: "md", align: "center" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Stack",
          props: { direction: "row", gap: "md", align: "center" },
          children: ["badge-a", "badge-b", "badge-c"],
        },
        "badge-a": { type: "Badge", props: { label: "Item A", color: "blue" }, children: [] },
        "badge-b": { type: "Badge", props: { label: "Item B", color: "green" }, children: [] },
        "badge-c": { type: "Badge", props: { label: "Item C", color: "purple" }, children: [] },
      },
    },
  },
  {
    name: "Card",
    description: "A card container with optional title",
    props: { title: "Card Title", subtitle: "Optional subtitle", variant: "default", padding: "md" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Card",
          props: { title: "Card Title", subtitle: "Optional subtitle", variant: "default", padding: "md" },
          children: ["text"],
        },
        text: { type: "Text", props: { content: "This is the card body content.", size: "sm", color: "muted" }, children: [] },
      },
    },
  },
  {
    name: "Heading",
    description: "A heading/title text element",
    props: { text: "Heading Text", level: "h2", color: "default" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Stack",
          props: { direction: "col", gap: "sm" },
          children: ["h1", "h2", "h3", "h4"],
        },
        h1: { type: "Heading", props: { text: "Heading H1", level: "h1" }, children: [] },
        h2: { type: "Heading", props: { text: "Heading H2", level: "h2" }, children: [] },
        h3: { type: "Heading", props: { text: "Heading H3", level: "h3", color: "accent" }, children: [] },
        h4: { type: "Heading", props: { text: "Heading H4", level: "h4", color: "muted" }, children: [] },
      },
    },
  },
  {
    name: "Text",
    description: "A paragraph or text block",
    props: { content: "...", size: "md", color: "default", weight: "normal" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Stack",
          props: { direction: "col", gap: "sm" },
          children: ["t1", "t2", "t3"],
        },
        t1: { type: "Text", props: { content: "Default text — size md, color default", size: "md" }, children: [] },
        t2: { type: "Text", props: { content: "Muted small text — size sm, color muted", size: "sm", color: "muted" }, children: [] },
        t3: { type: "Text", props: { content: "Bold accent text — size lg, color accent, weight bold", size: "lg", color: "accent", weight: "bold" }, children: [] },
      },
    },
  },
  {
    name: "Metric",
    description: "A KPI metric card showing a value with optional change indicator",
    props: { label: "Revenue", value: "$128,450", change: "+12.4%", trend: "up" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Stack",
          props: { direction: "col", gap: "lg" },
          children: ["m1", "m2", "m3"],
        },
        m1: { type: "Metric", props: { label: "Total Revenue", value: "$128,450", change: "+12.4% vs last month", trend: "up", format: "currency" }, children: [] },
        m2: { type: "Metric", props: { label: "Active Users", value: "24,891", change: "-3.1% vs last month", trend: "down", format: "number" }, children: [] },
        m3: { type: "Metric", props: { label: "Conversion", value: "3.62%", trend: "neutral", format: "percent" }, children: [] },
      },
    },
  },
  {
    name: "Button",
    description: "A clickable button element",
    props: { label: "Click Me", variant: "primary", size: "md" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Stack",
          props: { direction: "col", gap: "sm" },
          children: ["row1", "row2"],
        },
        row1: { type: "Stack", props: { direction: "row", gap: "sm", wrap: true, align: "center" }, children: ["btn-primary", "btn-secondary", "btn-outline", "btn-ghost", "btn-danger"] },
        row2: { type: "Stack", props: { direction: "row", gap: "sm", wrap: true, align: "center" }, children: ["btn-sm", "btn-lg", "btn-icon", "btn-disabled"] },
        "btn-primary": { type: "Button", props: { label: "Primary", variant: "primary" }, children: [] },
        "btn-secondary": { type: "Button", props: { label: "Secondary", variant: "secondary" }, children: [] },
        "btn-outline": { type: "Button", props: { label: "Outline", variant: "outline" }, children: [] },
        "btn-ghost": { type: "Button", props: { label: "Ghost", variant: "ghost" }, children: [] },
        "btn-danger": { type: "Button", props: { label: "Danger", variant: "danger" }, children: [] },
        "btn-sm": { type: "Button", props: { label: "Small", variant: "outline", size: "sm" }, children: [] },
        "btn-lg": { type: "Button", props: { label: "Large", variant: "primary", size: "lg" }, children: [] },
        "btn-icon": { type: "Button", props: { label: "With Icon", variant: "primary", icon: "✨" }, children: [] },
        "btn-disabled": { type: "Button", props: { label: "Disabled", variant: "primary", disabled: true }, children: [] },
      },
    },
  },
  {
    name: "Badge",
    description: "A small label/tag badge",
    props: { label: "Label", color: "default" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Stack",
          props: { direction: "row", gap: "sm", wrap: true, align: "center" },
          children: ["b-default", "b-blue", "b-green", "b-yellow", "b-red", "b-purple"],
        },
        "b-default": { type: "Badge", props: { label: "Default" }, children: [] },
        "b-blue": { type: "Badge", props: { label: "Blue", color: "blue" }, children: [] },
        "b-green": { type: "Badge", props: { label: "Green", color: "green" }, children: [] },
        "b-yellow": { type: "Badge", props: { label: "Yellow", color: "yellow" }, children: [] },
        "b-red": { type: "Badge", props: { label: "Red", color: "red" }, children: [] },
        "b-purple": { type: "Badge", props: { label: "Purple", color: "purple" }, children: [] },
      },
    },
  },
  {
    name: "Divider",
    description: "A horizontal divider line",
    props: { label: "optional label" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Stack",
          props: { direction: "col", gap: "sm" },
          children: ["text1", "div1", "text2", "div2", "text3"],
        },
        text1: { type: "Text", props: { content: "Section above divider", size: "sm" }, children: [] },
        div1: { type: "Divider", props: {}, children: [] },
        text2: { type: "Text", props: { content: "Divider with label below", size: "sm" }, children: [] },
        div2: { type: "Divider", props: { label: "OR" }, children: [] },
        text3: { type: "Text", props: { content: "Section after labeled divider", size: "sm" }, children: [] },
      },
    },
  },
  {
    name: "Avatar",
    description: "A user avatar with name and role",
    props: { name: "Alice Chen", role: "Engineer", color: "blue" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Stack",
          props: { direction: "col", gap: "md" },
          children: ["av1", "av2", "av3", "av4", "av5"],
        },
        av1: { type: "Avatar", props: { name: "Alice Chen", role: "Frontend Engineer", color: "blue" }, children: [] },
        av2: { type: "Avatar", props: { name: "Bob Torres", role: "Product Manager", color: "green" }, children: [] },
        av3: { type: "Avatar", props: { name: "Sara Kim", role: "Designer", color: "purple" }, children: [] },
        av4: { type: "Avatar", props: { name: "James Park", role: "Backend Engineer", color: "orange" }, children: [] },
        av5: { type: "Avatar", props: { name: "Mia Lin", role: "Data Scientist", color: "pink" }, children: [] },
      },
    },
  },
  {
    name: "ProgressBar",
    description: "A progress bar with percentage",
    props: { label: "Progress", value: 65, color: "blue" },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "Stack",
          props: { direction: "col", gap: "md" },
          children: ["pb1", "pb2", "pb3", "pb4", "pb5"],
        },
        pb1: { type: "ProgressBar", props: { label: "Revenue Target", value: 74, color: "blue" }, children: [] },
        pb2: { type: "ProgressBar", props: { label: "User Growth", value: 58, color: "green" }, children: [] },
        pb3: { type: "ProgressBar", props: { label: "Closed Deals", value: 91, color: "purple" }, children: [] },
        pb4: { type: "ProgressBar", props: { label: "NPS Score", value: 43, color: "yellow" }, children: [] },
        pb5: { type: "ProgressBar", props: { label: "Bug Fix Rate", value: 28, color: "red" }, children: [] },
      },
    },
  },
  {
    name: "ContractCard",
    description: "A financial contract card showing document title, PDF file info, key metrics and action buttons",
    props: {
      title: "资管产品合同",
      subtitle: "华创证券创金宝/贵和系列集合资产管理计划",
      fileName: "合同.pdf",
      contractNo: "CJB-GH01",
      purchaseAmount: "5000万元",
      riskLevel: "R2",
      expectedReturn: "3.0%-3.5%",
    },
    spec: {
      root: "root",
      elements: {
        root: {
          type: "ContractCard",
          props: {
            title: "资管产品合同",
            subtitle: "华创证券创金宝/贵和系列集合资产管理计划",
            fileName: "华创证券创金宝/贵和系列集合资产管理计划合同.pdf",
            contractNo: "CJB-GH01",
            purchaseAmount: "5000万元",
            riskLevel: "R2",
            expectedReturn: "3.0%-3.5%",
          },
          children: [],
        },
      },
    },
  },
];

const componentNames = catalog.componentNames;
const extraComponents = ["PocketBaseManager"];
const allComponentNames = [...componentDemos.map((d) => d.name), ...extraComponents];

// ── Prompt builder ──────────────────────────────────────────────────────────

const COMPONENT_SCHEMA = componentDemos
  .map(
    (d) =>
      `### ${d.name}\n` +
      `description: ${d.description}\n` +
      `example props: ${JSON.stringify(d.props, null, 2)}`
  )
  .join("\n\n");

const DEFAULT_PROMPT = `You are a UI generator that produces JSON specs for the json-render React framework.

## Available Components

${COMPONENT_SCHEMA}

## Spec Format

Respond with a valid JSON object in this exact shape:

\`\`\`json
{
  "root": "<root-element-id>",
  "elements": {
    "<id>": {
      "type": "<ComponentName>",
      "props": { ... },
      "children": ["<child-id>", ...]
    }
  }
}
\`\`\`

## Rules

- Only use the component types listed above — no custom or invented types.
- Every element referenced in a \`children\` array must exist as a key in \`elements\`.
- Props must match the component's schema exactly; omit optional fields rather than passing null.
- Use descriptive, unique IDs (e.g. "header-title", "metrics-row").
- Compose layouts with \`Stack\` (direction: "row" | "col") and \`Card\` as wrappers.
- Leaf components (Heading, Text, Metric, Badge, Button, Divider, Avatar, ProgressBar, ContractCard) should have \`"children": []\`.
- Return only the JSON object — no explanation, no markdown outside the code block.

## Example

User: "Show a user profile with name, role badge, and a follow button"

\`\`\`json
{
  "root": "root",
  "elements": {
    "root": { "type": "Card", "props": { "padding": "md" }, "children": ["inner"] },
    "inner": { "type": "Stack", "props": { "direction": "col", "gap": "md" }, "children": ["avatar", "badge-row", "follow-btn"] },
    "avatar": { "type": "Avatar", "props": { "name": "Jordan Lee", "role": "Senior Engineer", "color": "purple" }, "children": [] },
    "badge-row": { "type": "Stack", "props": { "direction": "row", "gap": "sm" }, "children": ["skill-badge"] },
    "skill-badge": { "type": "Badge", "props": { "label": "TypeScript", "color": "blue" }, "children": [] },
    "follow-btn": { "type": "Button", "props": { "label": "Follow", "variant": "primary", "size": "sm" }, "children": [] }
  }
}
\`\`\`

Now generate a spec for the following request:`;

// ── Prompt Modal ─────────────────────────────────────────────────────────────

function PromptModal({ onClose }: { onClose: () => void }) {
  const [text, setText] = useState(DEFAULT_PROMPT);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 flex flex-col max-h-[90vh]">
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="text-base font-bold text-gray-900">AI Generation Prompt</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              将此提示词发送给 AI，即可生成 json-render 组件 spec
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors text-lg leading-none"
          >
            ×
          </button>
        </div>

        {/* Textarea */}
        <div className="flex-1 overflow-hidden px-6 py-4">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            spellCheck={false}
            className="w-full h-full min-h-[400px] text-xs font-mono bg-gray-950 text-gray-100 rounded-xl p-4 resize-none outline-none leading-relaxed border border-gray-800 focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 shrink-0">
          <span className="text-xs text-gray-400">
            {text.length.toLocaleString()} 字符 · 可直接编辑后复制
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
            >
              关闭
            </button>
            <button
              onClick={handleCopy}
              className={[
                "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                copied
                  ? "bg-emerald-600 text-white"
                  : "bg-indigo-600 text-white hover:bg-indigo-700",
              ].join(" ")}
            >
              {copied ? "✓ 已复制" : "复制提示词"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ShowcasePage() {
  const [active, setActive] = useState(allComponentNames[0]);
  const [showPrompt, setShowPrompt] = useState(false);
  const demo = componentDemos.find((d) => d.name === active);

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="shrink-0 bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">J</span>
            </div>
            <span className="text-sm font-bold text-gray-900">json-render</span>
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-sm text-gray-500">Component Showcase</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full font-medium">
            {componentNames.length} components
          </span>
          <button
            onClick={() => setShowPrompt(true)}
            className="px-3 py-1.5 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            ✦ AI 提示词
          </button>
          <Link href="/" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
            ← Back
          </Link>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar — component list */}
        <aside className="w-56 shrink-0 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="px-3 pt-4 pb-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mb-1">
              Components
            </p>
          </div>
          <nav className="px-3 pb-4 flex flex-col gap-0.5">
            {allComponentNames.map((name) => (
              <button
                key={name}
                onClick={() => setActive(name)}
                className={[
                  "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                  name === active
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                ].join(" ")}
              >
                {name}
              </button>
            ))}
          </nav>
        </aside>

        {/* Right detail panel */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-8 py-8">
            {active === "PocketBaseManager" && (
              <>
                {/* Component title */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-xl font-bold text-gray-900">PocketBaseManager</h1>
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-mono">
                      composite React component
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    使用 json-render + PocketBase 的完整数据管理页面，展示列表、搜索、分页，以及新建/编辑记录。
                  </p>
                </div>

                {/* Preview */}
                <section className="mb-6">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Preview</p>
                  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <PocketBaseManager />
                  </div>
                </section>
              </>
            )}

            {active !== "PocketBaseManager" && demo && (
              <>
                {/* Component title */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-xl font-bold text-gray-900">{demo.name}</h1>
                    <code className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-mono">
                      type: &quot;{demo.name}&quot;
                    </code>
                  </div>
                  <p className="text-sm text-gray-500">{demo.description}</p>
                </div>

                {/* Preview */}
                <section className="mb-6">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Preview</p>
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <JSONUIProvider registry={registry}>
                      <Renderer spec={demo.spec} registry={registry} />
                    </JSONUIProvider>
                  </div>
                </section>

                {/* Example props */}
                <section className="mb-6">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Example Props</p>
                  <pre className="text-xs font-mono bg-gray-900 text-gray-100 rounded-xl p-5 overflow-auto leading-relaxed">
                    {JSON.stringify(demo.props, null, 2)}
                  </pre>
                </section>

                {/* JSON Spec */}
                <section>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">JSON Spec</p>
                  <pre className="text-xs font-mono bg-gray-900 text-gray-100 rounded-xl p-5 overflow-auto leading-relaxed max-h-96">
                    {JSON.stringify(demo.spec, null, 2)}
                  </pre>
                </section>
              </>
            )}
          </div>
        </main>
      </div>

      {showPrompt && <PromptModal onClose={() => setShowPrompt(false)} />}
    </div>
  );
}
