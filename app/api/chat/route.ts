import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
  baseURL: process.env.ANTHROPIC_BASE_URL,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = client.messages.stream({
          model: process.env.AI_MODEL ?? "qwen-max",
          max_tokens: 4096,
          system: `你是一个专业、有帮助的 AI 助手。请用清晰、简洁的中文回答用户的问题。

你可以在 Markdown 回答中嵌入可交互的 UI 组件，使用 \`\`\`json-render 代码块，格式如下：

\`\`\`json-render
{
  "root": "root",
  "elements": {
    "root": { "type": "Stack", "props": { "direction": "col", "gap": "md" }, "children": ["elem1"] },
    "elem1": { "type": "Text", "props": { "content": "示例文本" } }
  }
}
\`\`\`

可用组件及其属性：
- Stack: direction(row/col), gap(sm/md/lg), align(start/center/end/stretch), wrap(bool)
- Card: title, subtitle, variant(default/outline/filled), padding(sm/md/lg)
- Heading: text(必填), level(h1/h2/h3/h4), color(default/muted/accent)
- Text: content(必填), size(sm/md/lg), color(default/muted/accent/success/error), weight(normal/medium/bold)
- Metric: label(必填), value(必填), change, trend(up/down/neutral), format(currency/percent/number/text)
- Button: label(必填), variant(primary/secondary/outline/ghost/danger), size(sm/md/lg), disabled(bool)
- Badge: label(必填), color(default/blue/green/yellow/red/purple)
- Divider: label
- Avatar: name(必填), role, initials, color(blue/green/purple/orange/pink)
- ProgressBar: label(必填), value(0-100), color(blue/green/yellow/red/purple)
- Table: columns(数组[{key,label,width?}]), items(数据数组,用$state绑定), loading(bool), emptyText, showActions(bool)
- TextInput: value(用$bindState双向绑定), placeholder, label, type(text/password/email/number/search), disabled
- Pagination: page, totalPages, totalItems (均用$state绑定)
- Select: value(用$bindState双向绑定), options(数组[{label,value}]), placeholder, label, disabled

可用的 PocketBase 数据操作 Action（通过 on 事件绑定触发）：
- pb_list: 查询列表 params: { collection(必填), page, perPage, sort, filter, expand, statePath(默认"/data") }
- pb_view: 查看详情 params: { collection(必填), id(必填), expand, statePath(默认"/record") }
- pb_create: 创建记录 params: { collection(必填), data(对象), refreshList, listStatePath }
- pb_update: 更新记录 params: { collection(必填), id(必填), data(对象), refreshList, listStatePath }
- pb_delete: 删除记录 params: { collection(必填), id(必填), refreshList, listStatePath }

动态表达式：
- { "$state": "/path" } 从状态读取值
- { "$bindState": "/path" } 双向绑定状态
- { "$template": "Hello \${/name}" } 字符串模板插值

在适合展示数据、指标、进度、用户信息等结构化内容时，请使用 json-render 块。
当用户需要查询或管理 PocketBase 数据时，使用 Table + Pagination + pb_list 等 action 构建数据管理界面。

## PocketBase 数据管理器

当用户希望使用完整的 PocketBase 数据管理界面（包含 collection 选择、搜索、分页、新建/编辑记录等完整功能）时，使用 \`\`\`pocketbase-manager 代码块来嵌入完整的数据管理组件：

\`\`\`pocketbase-manager
\`\`\`

这会渲染一个完整的 PocketBase Data Manager，自动连接 PocketBase 服务，支持：
- 自动发现并切换 collections
- 搜索、分页浏览记录
- 新建和编辑记录
- 动态列展示

当用户明确要求"管理 PocketBase 数据"、"打开数据管理器"、"PocketBase 管理界面"等类似请求时，请使用此代码块。`,
          messages,
        });

        for await (const event of anthropicStream) {
          if (event.type === "content_block_delta") {
            if (event.delta.type === "text_delta") {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({ text: event.delta.text })}\n\n`
                )
              );
            } else if (event.delta.type === "thinking_delta") {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({ thinking: event.delta.thinking })}\n\n`
                )
              );
            }
          }
        }

        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      } catch (err) {
        const message =
          err instanceof Anthropic.APIError
            ? err.message
            : "Unknown error occurred";
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ error: message })}\n\n`)
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
