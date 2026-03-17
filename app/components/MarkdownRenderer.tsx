"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Renderer, JSONUIProvider } from "@json-render/react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { registry } from "../lib/registry";
import { PocketBaseManager } from "../lib/components";

// Unique tag used as placeholder for incomplete/loading json-render blocks
const LOADING_TAG = "__json-render-loading__";
const LOADING_PLACEHOLDER = `\n\n\`\`\`${LOADING_TAG}\n\n\`\`\`\n\n`;

/**
 * Replace any unclosed ```json-render block (streaming, incomplete) with a
 * loading placeholder so react-markdown never sees partial JSON as plain text.
 */
function processContent(content: string): string {
  const blockTypes = ["```json-render", "```pocketbase-manager"];
  const CLOSE = "\n```";
  let result = content;

  for (const OPEN of blockTypes) {
    let pos = 0;
    while (true) {
      const openIdx = result.indexOf(OPEN, pos);
      if (openIdx === -1) break;

      const closeIdx = result.indexOf(CLOSE, openIdx + OPEN.length);
      if (closeIdx === -1) {
        return result.slice(0, openIdx) + LOADING_PLACEHOLDER;
      }

      pos = closeIdx + CLOSE.length;
    }
  }

  return result;
}

function JsonRenderLoading() {
  return (
    <div className="my-2 flex items-center gap-2 text-muted-foreground text-sm py-2">
      <Loader2 className="size-4 animate-spin" />
      <span>渲染中…</span>
    </div>
  );
}

function JsonRenderBlock({ children }: { children: React.ReactNode }) {
  const rawContent = String(
    React.isValidElement(children)
      ? (children.props as { children?: unknown }).children
      : children
  ).trim();

  try {
    const spec = JSON.parse(rawContent);
    if (!spec || typeof spec.root !== "string" || typeof spec.elements !== "object") {
      throw new Error("Invalid spec");
    }
    return (
      <div className="my-2">
        <JSONUIProvider registry={registry}>
          <Renderer spec={spec} registry={registry} />
        </JSONUIProvider>
      </div>
    );
  } catch {
    // JSON incomplete or invalid — keep showing loading
    return <JsonRenderLoading />;
  }
}

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const processedContent = processContent(content);

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 className="text-xl font-bold mt-4 mb-2 leading-tight first:mt-0">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-lg font-semibold mt-3 mb-1.5 leading-tight first:mt-0">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-base font-semibold mt-2.5 mb-1 leading-tight first:mt-0">{children}</h3>
        ),
        h4: ({ children }) => (
          <h4 className="text-sm font-semibold mt-2 mb-1 leading-tight first:mt-0">{children}</h4>
        ),
        p: ({ children }) => (
          <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>
        ),
        ul: ({ children }) => (
          <ul className="mb-2 ml-4 list-disc space-y-0.5 last:mb-0">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-2 ml-4 list-decimal space-y-0.5 last:mb-0">{children}</ol>
        ),
        li: ({ children }) => (
          <li className="leading-relaxed">{children}</li>
        ),
        blockquote: ({ children }) => (
          <blockquote className="my-2 border-l-4 border-border pl-3 text-muted-foreground italic">
            {children}
          </blockquote>
        ),
        hr: () => <hr className="my-3 border-border" />,
        strong: ({ children }) => (
          <strong className="font-semibold">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic">{children}</em>
        ),
        del: ({ children }) => (
          <del className="line-through opacity-70">{children}</del>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
          >
            {children}
          </a>
        ),
        code: ({ className, children, ...props }) => {
          const isInline = !className;
          if (isInline) {
            return (
              <code
                className="rounded px-1 py-0.5 bg-muted font-mono text-[0.8em] text-foreground"
                {...props}
              >
                {children}
              </code>
            );
          }
          return (
            <code className={cn("font-mono text-[0.85em]", className)} {...props}>
              {children}
            </code>
          );
        },
        pre: ({ children }) => {
          const codeChild = React.Children.toArray(children).find(
            (c) =>
              React.isValidElement(c) &&
              (c.props as { className?: string }).className?.startsWith("language-")
          ) as React.ReactElement | undefined;

          const className =
            (codeChild?.props as { className?: string } | undefined)?.className ?? "";

          if (className === `language-${LOADING_TAG}`) {
            return <JsonRenderLoading />;
          }

          if (className === "language-json-render") {
            return <JsonRenderBlock>{(codeChild?.props as { children?: React.ReactNode } | undefined)?.children}</JsonRenderBlock>;
          }

          if (className === "language-pocketbase-manager") {
            return (
              <div className="my-2 rounded-xl border border-border overflow-hidden">
                <PocketBaseManager />
              </div>
            );
          }

          return (
            <pre className="my-2 overflow-x-auto rounded-lg bg-muted px-4 py-3 text-sm leading-relaxed last:mb-0">
              {children}
            </pre>
          );
        },
        table: ({ children }) => (
          <div className="my-2 w-full overflow-x-auto last:mb-0">
            <table className="w-full border-collapse text-sm">{children}</table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="border-b border-border">{children}</thead>
        ),
        tbody: ({ children }) => (
          <tbody>{children}</tbody>
        ),
        tr: ({ children }) => (
          <tr className="border-b border-border last:border-0">{children}</tr>
        ),
        th: ({ children }) => (
          <th className="px-3 py-1.5 text-left font-semibold text-foreground">{children}</th>
        ),
        td: ({ children }) => (
          <td className="px-3 py-1.5 text-foreground">{children}</td>
        ),
      }}
    >
      {processedContent}
    </ReactMarkdown>
  );
}
