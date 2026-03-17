import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { z } from "zod";

export const catalog = defineCatalog(schema, {
  components: {
    Stack: {
      props: z.object({
        direction: z.enum(["row", "col"]).default("col"),
        gap: z.enum(["sm", "md", "lg"]).default("md"),
        align: z.enum(["start", "center", "end", "stretch"]).default("stretch").nullable().optional(),
        wrap: z.boolean().default(false).nullable().optional(),
      }),
      description: "A flex container for layout",
    },
    Card: {
      props: z.object({
        title: z.string().nullable().optional(),
        subtitle: z.string().nullable().optional(),
        variant: z.enum(["default", "outline", "filled"]).default("default").nullable().optional(),
        padding: z.enum(["sm", "md", "lg"]).default("md").nullable().optional(),
      }),
      description: "A card container with optional title",
    },
    Heading: {
      props: z.object({
        text: z.string(),
        level: z.enum(["h1", "h2", "h3", "h4"]).default("h2"),
        color: z.enum(["default", "muted", "accent"]).default("default").nullable().optional(),
      }),
      description: "A heading/title text element",
    },
    Text: {
      props: z.object({
        content: z.string(),
        size: z.enum(["sm", "md", "lg"]).default("md").nullable().optional(),
        color: z.enum(["default", "muted", "accent", "success", "error"]).default("default").nullable().optional(),
        weight: z.enum(["normal", "medium", "bold"]).default("normal").nullable().optional(),
      }),
      description: "A paragraph or text block",
    },
    Metric: {
      props: z.object({
        label: z.string(),
        value: z.string(),
        change: z.string().nullable().optional(),
        trend: z.enum(["up", "down", "neutral"]).default("neutral").nullable().optional(),
        format: z.enum(["currency", "percent", "number", "text"]).default("text").nullable().optional(),
      }),
      description: "A KPI metric card showing a value with optional change indicator",
    },
    Button: {
      props: z.object({
        label: z.string(),
        variant: z.enum(["primary", "secondary", "outline", "ghost", "danger"]).default("primary").nullable().optional(),
        size: z.enum(["sm", "md", "lg"]).default("md").nullable().optional(),
        icon: z.string().nullable().optional(),
        disabled: z.boolean().default(false).nullable().optional(),
      }),
      description: "A clickable button element",
    },
    Badge: {
      props: z.object({
        label: z.string(),
        color: z.enum(["default", "blue", "green", "yellow", "red", "purple"]).default("default").nullable().optional(),
      }),
      description: "A small label/tag badge",
    },
    Divider: {
      props: z.object({
        label: z.string().nullable().optional(),
      }),
      description: "A horizontal divider line",
    },
    Avatar: {
      props: z.object({
        name: z.string(),
        role: z.string().nullable().optional(),
        initials: z.string().nullable().optional(),
        color: z.enum(["blue", "green", "purple", "orange", "pink"]).default("blue").nullable().optional(),
      }),
      description: "A user avatar with name and role",
    },
    ProgressBar: {
      props: z.object({
        label: z.string(),
        value: z.number().min(0).max(100),
        color: z.enum(["blue", "green", "yellow", "red", "purple"]).default("blue").nullable().optional(),
      }),
      description: "A progress bar with percentage",
    },
    ContractCard: {
      props: z.object({
        title: z.string(),
        subtitle: z.string(),
        fileName: z.string(),
        contractNo: z.string(),
        purchaseAmount: z.string(),
        riskLevel: z.string(),
        expectedReturn: z.string(),
      }),
      description: "A financial contract card showing document title, PDF file info, key metrics (purchase amount, risk level, expected return), and preview/sign action buttons",
    },
  },
  actions: {
    button_click: {
      description: "Handle a button click action",
    },
    refresh: {
      description: "Refresh the displayed data",
    },
  },
});

export type AppCatalog = typeof catalog;
