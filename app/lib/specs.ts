import type { Spec } from "@json-render/react";

export interface DemoScenario {
  id: string;
  label: string;
  prompt: string;
  description: string;
  spec: Spec;
}

export const scenarios: DemoScenario[] = [
  {
    id: "dashboard",
    label: "Analytics Dashboard",
    prompt: "Show me a sales analytics dashboard with key metrics and team performance",
    description: "A metrics dashboard with KPIs, progress bars, and team info",
    spec: {
      root: "root",
      elements: {
        root: { type: "Stack", props: { direction: "col", gap: "lg" }, children: ["heading-row", "metrics-row", "bottom-row"] },

        // Header row
        "heading-row": { type: "Stack", props: { direction: "row", gap: "md", align: "center" }, children: ["heading", "badge-live", "refresh-btn"] },
        heading: { type: "Heading", props: { text: "Sales Analytics", level: "h1", color: "default" }, children: [] },
        "badge-live": { type: "Badge", props: { label: "Live", color: "green" }, children: [] },
        "refresh-btn": { type: "Button", props: { label: "Refresh", variant: "outline", size: "sm", icon: "↻" }, children: [] },

        // Metrics row
        "metrics-row": { type: "Stack", props: { direction: "row", gap: "md", wrap: true }, children: ["card-revenue", "card-users", "card-conv", "card-arpu"] },
        "card-revenue": { type: "Card", props: { variant: "outline", padding: "md" }, children: ["metric-revenue"] },
        "metric-revenue": { type: "Metric", props: { label: "Total Revenue", value: "$128,450", change: "+12.4% vs last month", trend: "up", format: "currency" }, children: [] },
        "card-users": { type: "Card", props: { variant: "outline", padding: "md" }, children: ["metric-users"] },
        "metric-users": { type: "Metric", props: { label: "Active Users", value: "24,891", change: "+8.1% vs last month", trend: "up", format: "number" }, children: [] },
        "card-conv": { type: "Card", props: { variant: "outline", padding: "md" }, children: ["metric-conv"] },
        "metric-conv": { type: "Metric", props: { label: "Conversion Rate", value: "3.62%", change: "-0.3% vs last month", trend: "down", format: "percent" }, children: [] },
        "card-arpu": { type: "Card", props: { variant: "outline", padding: "md" }, children: ["metric-arpu"] },
        "metric-arpu": { type: "Metric", props: { label: "ARPU", value: "$5.16", change: "+4.0% vs last month", trend: "up", format: "currency" }, children: [] },

        // Bottom row
        "bottom-row": { type: "Stack", props: { direction: "row", gap: "md", align: "stretch", wrap: true }, children: ["team-card", "goals-card"] },

        // Team card
        "team-card": { type: "Card", props: { title: "Top Performers", subtitle: "This month", variant: "default", padding: "md" }, children: ["team-list"] },
        "team-list": { type: "Stack", props: { direction: "col", gap: "md" }, children: ["member-1", "member-2", "member-3"] },
        "member-1": { type: "Avatar", props: { name: "Alice Chen", role: "Account Executive · $42,300", color: "purple" }, children: [] },
        "member-2": { type: "Avatar", props: { name: "Bob Torres", role: "Account Executive · $38,800", color: "blue" }, children: [] },
        "member-3": { type: "Avatar", props: { name: "Sara Kim", role: "Sales Manager · $31,200", color: "green" }, children: [] },

        // Goals card
        "goals-card": { type: "Card", props: { title: "Q2 Goals", subtitle: "Progress toward quarterly targets", variant: "default", padding: "md" }, children: ["goals-list"] },
        "goals-list": { type: "Stack", props: { direction: "col", gap: "md" }, children: ["pb-revenue", "pb-users", "pb-deals", "pb-nps"] },
        "pb-revenue": { type: "ProgressBar", props: { label: "Revenue Target", value: 74, color: "blue" }, children: [] },
        "pb-users": { type: "ProgressBar", props: { label: "User Growth", value: 58, color: "green" }, children: [] },
        "pb-deals": { type: "ProgressBar", props: { label: "Closed Deals", value: 91, color: "purple" }, children: [] },
        "pb-nps": { type: "ProgressBar", props: { label: "NPS Score", value: 43, color: "yellow" }, children: [] },
      },
    },
  },

  {
    id: "profile",
    label: "User Profile",
    prompt: "Create a user profile card for a software engineer with their skills and recent activity",
    description: "A profile card with user info, skills, and activity",
    spec: {
      root: "root",
      elements: {
        root: { type: "Stack", props: { direction: "col", gap: "lg" }, children: ["profile-card", "skills-card", "activity-card"] },

        // Profile
        "profile-card": {
          type: "Card",
          props: { variant: "default", padding: "lg" },
          children: ["profile-inner"],
        },
        "profile-inner": { type: "Stack", props: { direction: "col", gap: "md" }, children: ["avatar-row", "divider-1", "bio-text", "btn-row"] },
        "avatar-row": { type: "Avatar", props: { name: "Jordan Lee", role: "Senior Software Engineer · Vercel", color: "purple", initials: "JL" }, children: [] },
        "divider-1": { type: "Divider", props: { label: "" }, children: [] },
        "bio-text": { type: "Text", props: { content: "Building developer tools and open-source infrastructure. Passionate about TypeScript, distributed systems, and great DX.", size: "md", color: "muted" }, children: [] },
        "btn-row": { type: "Stack", props: { direction: "row", gap: "sm" }, children: ["btn-message", "btn-follow"] },
        "btn-message": { type: "Button", props: { label: "Message", variant: "primary", size: "sm" }, children: [] },
        "btn-follow": { type: "Button", props: { label: "Follow", variant: "outline", size: "sm" }, children: [] },

        // Skills
        "skills-card": { type: "Card", props: { title: "Skills & Expertise", variant: "outline", padding: "md" }, children: ["skills-stack"] },
        "skills-stack": { type: "Stack", props: { direction: "row", gap: "sm", wrap: true }, children: ["badge-ts", "badge-react", "badge-node", "badge-k8s", "badge-rust", "badge-postgres"] },
        "badge-ts": { type: "Badge", props: { label: "TypeScript", color: "blue" }, children: [] },
        "badge-react": { type: "Badge", props: { label: "React", color: "blue" }, children: [] },
        "badge-node": { type: "Badge", props: { label: "Node.js", color: "green" }, children: [] },
        "badge-k8s": { type: "Badge", props: { label: "Kubernetes", color: "purple" }, children: [] },
        "badge-rust": { type: "Badge", props: { label: "Rust", color: "yellow" }, children: [] },
        "badge-postgres": { type: "Badge", props: { label: "PostgreSQL", color: "default" }, children: [] },

        // Activity
        "activity-card": { type: "Card", props: { title: "Recent Activity", variant: "outline", padding: "md" }, children: ["activity-list"] },
        "activity-list": { type: "Stack", props: { direction: "col", gap: "sm" }, children: ["act-1", "div-a", "act-2", "div-b", "act-3"] },
        "act-1": { type: "Text", props: { content: "⭐  Starred vercel/next.js — 2 hours ago", size: "sm", color: "default" }, children: [] },
        "div-a": { type: "Divider", props: {}, children: [] },
        "act-2": { type: "Text", props: { content: "🔀  Merged PR #4821: Add streaming RSC support — yesterday", size: "sm", color: "default" }, children: [] },
        "div-b": { type: "Divider", props: {}, children: [] },
        "act-3": { type: "Text", props: { content: "💬  Commented on issue #3910: Edge runtime memory — 2 days ago", size: "sm", color: "default" }, children: [] },
      },
    },
  },

  {
    id: "onboarding",
    label: "Onboarding Flow",
    prompt: "Build a product onboarding checklist with steps and progress for a new user",
    description: "A step-by-step onboarding card with progress tracking",
    spec: {
      root: "root",
      elements: {
        root: { type: "Stack", props: { direction: "col", gap: "lg" }, children: ["welcome-card", "progress-card", "steps-card"] },

        // Welcome
        "welcome-card": { type: "Card", props: { variant: "filled", padding: "lg" }, children: ["welcome-inner"] },
        "welcome-inner": { type: "Stack", props: { direction: "col", gap: "sm" }, children: ["welcome-heading", "welcome-text"] },
        "welcome-heading": { type: "Heading", props: { text: "👋 Welcome to Acme!", level: "h2", color: "default" }, children: [] },
        "welcome-text": { type: "Text", props: { content: "You're almost ready to go. Complete these steps to get the most out of your workspace.", size: "md", color: "muted" }, children: [] },

        // Progress
        "progress-card": { type: "Card", props: { variant: "outline", padding: "md" }, children: ["progress-inner"] },
        "progress-inner": { type: "Stack", props: { direction: "col", gap: "md" }, children: ["progress-header", "pb-overall"] },
        "progress-header": { type: "Stack", props: { direction: "row", gap: "sm", align: "center" }, children: ["progress-label", "badge-2of5"] },
        "progress-label": { type: "Text", props: { content: "Setup progress", size: "sm", color: "default", weight: "medium" }, children: [] },
        "badge-2of5": { type: "Badge", props: { label: "2 of 5 complete", color: "blue" }, children: [] },
        "pb-overall": { type: "ProgressBar", props: { label: "Overall completion", value: 40, color: "blue" }, children: [] },

        // Steps
        "steps-card": { type: "Card", props: { title: "Setup Checklist", variant: "default", padding: "md" }, children: ["steps-list"] },
        "steps-list": { type: "Stack", props: { direction: "col", gap: "md" }, children: ["step-1", "div-1", "step-2", "div-2", "step-3", "div-3", "step-4", "div-4", "step-5"] },

        "step-1": { type: "Stack", props: { direction: "row", gap: "md", align: "center" }, children: ["s1-badge", "s1-content"] },
        "s1-badge": { type: "Badge", props: { label: "✓ Done", color: "green" }, children: [] },
        "s1-content": { type: "Stack", props: { direction: "col", gap: "sm" }, children: ["s1-title", "s1-text"] },
        "s1-title": { type: "Text", props: { content: "Create your account", size: "md", weight: "medium" }, children: [] },
        "s1-text": { type: "Text", props: { content: "You're signed in and good to go.", size: "sm", color: "success" }, children: [] },

        "div-1": { type: "Divider", props: {}, children: [] },

        "step-2": { type: "Stack", props: { direction: "row", gap: "md", align: "center" }, children: ["s2-badge", "s2-content"] },
        "s2-badge": { type: "Badge", props: { label: "✓ Done", color: "green" }, children: [] },
        "s2-content": { type: "Stack", props: { direction: "col", gap: "sm" }, children: ["s2-title", "s2-text"] },
        "s2-title": { type: "Text", props: { content: "Invite team members", size: "md", weight: "medium" }, children: [] },
        "s2-text": { type: "Text", props: { content: "3 teammates have joined.", size: "sm", color: "success" }, children: [] },

        "div-2": { type: "Divider", props: {}, children: [] },

        "step-3": { type: "Stack", props: { direction: "row", gap: "md", align: "center" }, children: ["s3-badge", "s3-content", "s3-btn"] },
        "s3-badge": { type: "Badge", props: { label: "In Progress", color: "yellow" }, children: [] },
        "s3-content": { type: "Stack", props: { direction: "col", gap: "sm" }, children: ["s3-title", "s3-text"] },
        "s3-title": { type: "Text", props: { content: "Connect your data source", size: "md", weight: "medium" }, children: [] },
        "s3-text": { type: "Text", props: { content: "Link a database or API to power your workflows.", size: "sm", color: "muted" }, children: [] },
        "s3-btn": { type: "Button", props: { label: "Connect", variant: "primary", size: "sm" }, children: [] },

        "div-3": { type: "Divider", props: {}, children: [] },

        "step-4": { type: "Stack", props: { direction: "row", gap: "md", align: "center" }, children: ["s4-badge", "s4-content", "s4-btn"] },
        "s4-badge": { type: "Badge", props: { label: "Todo", color: "default" }, children: [] },
        "s4-content": { type: "Stack", props: { direction: "col", gap: "sm" }, children: ["s4-title", "s4-text"] },
        "s4-title": { type: "Text", props: { content: "Create your first workflow", size: "md", weight: "medium" }, children: [] },
        "s4-text": { type: "Text", props: { content: "Automate a task using our visual editor.", size: "sm", color: "muted" }, children: [] },
        "s4-btn": { type: "Button", props: { label: "Create", variant: "outline", size: "sm" }, children: [] },

        "div-4": { type: "Divider", props: {}, children: [] },

        "step-5": { type: "Stack", props: { direction: "row", gap: "md", align: "center" }, children: ["s5-badge", "s5-content", "s5-btn"] },
        "s5-badge": { type: "Badge", props: { label: "Todo", color: "default" }, children: [] },
        "s5-content": { type: "Stack", props: { direction: "col", gap: "sm" }, children: ["s5-title", "s5-text"] },
        "s5-title": { type: "Text", props: { content: "Set up notifications", size: "md", weight: "medium" }, children: [] },
        "s5-text": { type: "Text", props: { content: "Stay in the loop with Slack or email alerts.", size: "sm", color: "muted" }, children: [] },
        "s5-btn": { type: "Button", props: { label: "Configure", variant: "outline", size: "sm" }, children: [] },
      },
    },
  },
  {
    id: "contract",
    label: "资管合同卡片",
    prompt: "Show a financial asset management contract card with document info and action buttons",
    description: "A contract card with file info, key metrics, and sign/preview actions",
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
