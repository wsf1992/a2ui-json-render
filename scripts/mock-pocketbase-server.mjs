import http from "http";

const PORT = 8090;
const HOST = "127.0.0.1";

function pathname(url) {
  try {
    return new URL(url, "http://localhost").pathname;
  } catch {
    return url;
  }
}

function json(res, data) {
  const body = JSON.stringify(data);
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(body);
}

const COLLECTIONS = [
  {
    id: "col_contracts",
    name: "contracts",
    type: "base",
    fields: [
      { name: "title", type: "text" },
      { name: "party", type: "text" },
      { name: "amount", type: "number" },
      { name: "status", type: "text" },
      { name: "signDate", type: "text" },
    ],
  },
  {
    id: "col_products",
    name: "products",
    type: "base",
    fields: [
      { name: "title", type: "text" },
      { name: "price", type: "number" },
      { name: "category", type: "text" },
      { name: "stock", type: "number" },
    ],
  },
];

const RECORDS = {
  contracts: [
    { id: "ct_001", collectionId: "col_contracts", collectionName: "contracts", title: "华东区域代理合同", party: "上海锐行科技有限公司", amount: 580000, status: "已签署", signDate: "2026-01-15", created: "2026-01-15T09:30:00.000Z", updated: "2026-02-10T14:20:00.000Z" },
    { id: "ct_002", collectionId: "col_contracts", collectionName: "contracts", title: "云服务年度采购协议", party: "阿里云计算有限公司", amount: 1200000, status: "已签署", signDate: "2026-02-01", created: "2026-02-01T10:00:00.000Z", updated: "2026-02-28T16:45:00.000Z" },
    { id: "ct_003", collectionId: "col_contracts", collectionName: "contracts", title: "办公场地租赁合同", party: "万科物业管理有限公司", amount: 360000, status: "履行中", signDate: "2026-03-01", created: "2026-03-01T08:00:00.000Z", updated: "2026-03-10T11:30:00.000Z" },
    { id: "ct_004", collectionId: "col_contracts", collectionName: "contracts", title: "品牌设计服务合同", party: "北京灵感设计工作室", amount: 95000, status: "待审批", signDate: "", created: "2026-03-12T13:15:00.000Z", updated: "2026-03-12T13:15:00.000Z" },
    { id: "ct_005", collectionId: "col_contracts", collectionName: "contracts", title: "数据安全审计合同", party: "深圳安盾信息安全有限公司", amount: 220000, status: "已签署", signDate: "2025-11-20", created: "2025-11-20T09:00:00.000Z", updated: "2026-01-05T10:00:00.000Z" },
    { id: "ct_006", collectionId: "col_contracts", collectionName: "contracts", title: "员工培训外包协议", party: "杭州优学教育科技", amount: 48000, status: "已终止", signDate: "2025-06-10", created: "2025-06-10T14:00:00.000Z", updated: "2025-12-31T23:59:00.000Z" },
    { id: "ct_007", collectionId: "col_contracts", collectionName: "contracts", title: "智能硬件供货协议", party: "深圳华芯微电子有限公司", amount: 3500000, status: "履行中", signDate: "2026-02-20", created: "2026-02-20T11:00:00.000Z", updated: "2026-03-15T09:20:00.000Z" },
    { id: "ct_008", collectionId: "col_contracts", collectionName: "contracts", title: "法律顾问年度聘用合同", party: "北京中伦律师事务所", amount: 150000, status: "已签署", signDate: "2026-01-01", created: "2026-01-01T00:00:00.000Z", updated: "2026-01-01T00:00:00.000Z" },
    { id: "ct_009", collectionId: "col_contracts", collectionName: "contracts", title: "ERP系统实施合同", party: "用友网络科技股份有限公司", amount: 890000, status: "履行中", signDate: "2026-01-20", created: "2026-01-20T10:00:00.000Z", updated: "2026-03-01T09:00:00.000Z" },
    { id: "ct_010", collectionId: "col_contracts", collectionName: "contracts", title: "市场推广服务协议", party: "广州蓝标传媒有限公司", amount: 320000, status: "已签署", signDate: "2026-02-15", created: "2026-02-15T14:00:00.000Z", updated: "2026-02-15T14:00:00.000Z" },
    { id: "ct_011", collectionId: "col_contracts", collectionName: "contracts", title: "物流仓储外包合同", party: "顺丰供应链管理有限公司", amount: 750000, status: "履行中", signDate: "2025-12-01", created: "2025-12-01T08:30:00.000Z", updated: "2026-03-05T16:00:00.000Z" },
    { id: "ct_012", collectionId: "col_contracts", collectionName: "contracts", title: "网络安全等保测评合同", party: "启明星辰信息技术有限公司", amount: 185000, status: "已签署", signDate: "2026-03-10", created: "2026-03-10T09:00:00.000Z", updated: "2026-03-10T09:00:00.000Z" },
    { id: "ct_013", collectionId: "col_contracts", collectionName: "contracts", title: "IDC机房托管服务协议", party: "世纪互联数据中心有限公司", amount: 420000, status: "履行中", signDate: "2025-10-01", created: "2025-10-01T10:00:00.000Z", updated: "2026-01-15T11:30:00.000Z" },
    { id: "ct_014", collectionId: "col_contracts", collectionName: "contracts", title: "软件License采购合同", party: "微软（中国）有限公司", amount: 560000, status: "已签署", signDate: "2026-01-05", created: "2026-01-05T08:00:00.000Z", updated: "2026-01-10T15:00:00.000Z" },
    { id: "ct_015", collectionId: "col_contracts", collectionName: "contracts", title: "财务审计服务合同", party: "普华永道会计师事务所", amount: 280000, status: "待审批", signDate: "", created: "2026-03-14T10:30:00.000Z", updated: "2026-03-14T10:30:00.000Z" },
    { id: "ct_016", collectionId: "col_contracts", collectionName: "contracts", title: "华南渠道分销协议", party: "广州汇通商贸有限公司", amount: 670000, status: "已签署", signDate: "2026-02-28", created: "2026-02-28T09:00:00.000Z", updated: "2026-03-08T14:20:00.000Z" },
    { id: "ct_017", collectionId: "col_contracts", collectionName: "contracts", title: "企业邮箱服务协议", party: "网易（杭州）网络有限公司", amount: 36000, status: "履行中", signDate: "2025-09-01", created: "2025-09-01T10:00:00.000Z", updated: "2025-09-01T10:00:00.000Z" },
    { id: "ct_018", collectionId: "col_contracts", collectionName: "contracts", title: "视频会议系统采购合同", party: "腾讯云计算（北京）有限公司", amount: 198000, status: "已签署", signDate: "2025-11-15", created: "2025-11-15T11:00:00.000Z", updated: "2026-02-01T09:00:00.000Z" },
    { id: "ct_019", collectionId: "col_contracts", collectionName: "contracts", title: "知识产权代理合同", party: "北京集佳知识产权代理有限公司", amount: 85000, status: "已签署", signDate: "2026-01-25", created: "2026-01-25T14:00:00.000Z", updated: "2026-02-20T10:00:00.000Z" },
    { id: "ct_020", collectionId: "col_contracts", collectionName: "contracts", title: "厂房装修改造合同", party: "深圳中建装饰集团有限公司", amount: 2100000, status: "待审批", signDate: "", created: "2026-03-16T08:00:00.000Z", updated: "2026-03-16T08:00:00.000Z" },
    { id: "ct_021", collectionId: "col_contracts", collectionName: "contracts", title: "人力资源外包服务合同", party: "前程无忧人力资源有限公司", amount: 240000, status: "履行中", signDate: "2026-01-01", created: "2026-01-01T09:00:00.000Z", updated: "2026-03-01T10:00:00.000Z" },
    { id: "ct_022", collectionId: "col_contracts", collectionName: "contracts", title: "保险经纪服务合同", party: "中国平安财产保险股份有限公司", amount: 56000, status: "已签署", signDate: "2025-12-20", created: "2025-12-20T14:00:00.000Z", updated: "2025-12-20T14:00:00.000Z" },
    { id: "ct_023", collectionId: "col_contracts", collectionName: "contracts", title: "CDN加速服务协议", party: "网宿科技股份有限公司", amount: 168000, status: "履行中", signDate: "2025-08-01", created: "2025-08-01T10:00:00.000Z", updated: "2026-02-01T10:00:00.000Z" },
    { id: "ct_024", collectionId: "col_contracts", collectionName: "contracts", title: "食堂餐饮承包合同", party: "索迪斯（中国）餐饮管理有限公司", amount: 480000, status: "已终止", signDate: "2025-03-01", created: "2025-03-01T08:00:00.000Z", updated: "2026-02-28T23:59:00.000Z" },
    { id: "ct_025", collectionId: "col_contracts", collectionName: "contracts", title: "技术咨询服务合同", party: "麦肯锡咨询（上海）有限公司", amount: 1500000, status: "待审批", signDate: "", created: "2026-03-15T11:00:00.000Z", updated: "2026-03-15T11:00:00.000Z" },
    { id: "ct_026", collectionId: "col_contracts", collectionName: "contracts", title: "西南区域分销协议", party: "成都蜀信达商贸有限公司", amount: 430000, status: "已签署", signDate: "2026-02-10", created: "2026-02-10T09:30:00.000Z", updated: "2026-03-05T14:00:00.000Z" },
    { id: "ct_027", collectionId: "col_contracts", collectionName: "contracts", title: "AI大模型API接入协议", party: "百度智能云计算技术有限公司", amount: 720000, status: "履行中", signDate: "2026-03-01", created: "2026-03-01T10:00:00.000Z", updated: "2026-03-12T16:00:00.000Z" },
    { id: "ct_028", collectionId: "col_contracts", collectionName: "contracts", title: "员工体检服务合同", party: "美年大健康产业有限公司", amount: 92000, status: "已签署", signDate: "2026-01-10", created: "2026-01-10T08:00:00.000Z", updated: "2026-01-10T08:00:00.000Z" },
    { id: "ct_029", collectionId: "col_contracts", collectionName: "contracts", title: "消防工程维保合同", party: "北京利达消防设备有限公司", amount: 65000, status: "履行中", signDate: "2025-07-01", created: "2025-07-01T09:00:00.000Z", updated: "2026-01-01T09:00:00.000Z" },
    { id: "ct_030", collectionId: "col_contracts", collectionName: "contracts", title: "跨境电商平台合作协议", party: "杭州乐链网络科技有限公司", amount: 950000, status: "待审批", signDate: "", created: "2026-03-17T07:00:00.000Z", updated: "2026-03-17T07:00:00.000Z" },
  ],
  products: [
    { id: "pd_001", collectionId: "col_products", collectionName: "products", title: "智能路由器 Pro", price: 599, category: "网络设备", stock: 320, created: "2026-01-10T08:00:00.000Z", updated: "2026-03-01T12:00:00.000Z" },
    { id: "pd_002", collectionId: "col_products", collectionName: "products", title: "USB-C 扩展坞 7合1", price: 269, category: "配件", stock: 1500, created: "2026-01-15T10:30:00.000Z", updated: "2026-02-20T09:00:00.000Z" },
    { id: "pd_003", collectionId: "col_products", collectionName: "products", title: "机械键盘 TKL", price: 449, category: "外设", stock: 85, created: "2026-02-05T14:00:00.000Z", updated: "2026-03-10T16:30:00.000Z" },
    { id: "pd_004", collectionId: "col_products", collectionName: "products", title: "4K 显示器 27寸", price: 2999, category: "显示器", stock: 42, created: "2026-02-18T09:00:00.000Z", updated: "2026-03-12T11:00:00.000Z" },
    { id: "pd_005", collectionId: "col_products", collectionName: "products", title: "降噪耳机 ANC-900", price: 1299, category: "音频", stock: 200, created: "2026-03-01T08:00:00.000Z", updated: "2026-03-15T10:00:00.000Z" },
    { id: "pd_006", collectionId: "col_products", collectionName: "products", title: "无线鼠标 M720", price: 329, category: "外设", stock: 430, created: "2026-01-20T09:00:00.000Z", updated: "2026-02-15T10:00:00.000Z" },
    { id: "pd_007", collectionId: "col_products", collectionName: "products", title: "便携投影仪 Mini", price: 2499, category: "显示器", stock: 60, created: "2026-01-25T11:00:00.000Z", updated: "2026-03-05T14:00:00.000Z" },
    { id: "pd_008", collectionId: "col_products", collectionName: "products", title: "千兆交换机 8口", price: 189, category: "网络设备", stock: 800, created: "2026-02-01T08:30:00.000Z", updated: "2026-02-28T10:00:00.000Z" },
    { id: "pd_009", collectionId: "col_products", collectionName: "products", title: "Type-C 数据线 2m", price: 39, category: "配件", stock: 5000, created: "2026-02-05T09:00:00.000Z", updated: "2026-03-10T08:00:00.000Z" },
    { id: "pd_010", collectionId: "col_products", collectionName: "products", title: "桌面麦克风 Studio", price: 899, category: "音频", stock: 150, created: "2026-02-10T10:30:00.000Z", updated: "2026-03-08T15:00:00.000Z" },
    { id: "pd_011", collectionId: "col_products", collectionName: "products", title: "人体工学椅 X1", price: 1899, category: "办公家具", stock: 75, created: "2026-02-12T08:00:00.000Z", updated: "2026-03-01T09:00:00.000Z" },
    { id: "pd_012", collectionId: "col_products", collectionName: "products", title: "电动升降桌 160cm", price: 2599, category: "办公家具", stock: 35, created: "2026-02-15T14:00:00.000Z", updated: "2026-03-12T10:00:00.000Z" },
    { id: "pd_013", collectionId: "col_products", collectionName: "products", title: "NAS 存储 4盘位", price: 3299, category: "存储设备", stock: 28, created: "2026-02-18T10:00:00.000Z", updated: "2026-03-10T11:30:00.000Z" },
    { id: "pd_014", collectionId: "col_products", collectionName: "products", title: "企业级SSD 1TB", price: 899, category: "存储设备", stock: 210, created: "2026-02-20T09:00:00.000Z", updated: "2026-03-15T08:00:00.000Z" },
    { id: "pd_015", collectionId: "col_products", collectionName: "products", title: "高清摄像头 1080P", price: 349, category: "外设", stock: 600, created: "2026-02-22T11:00:00.000Z", updated: "2026-03-08T16:00:00.000Z" },
    { id: "pd_016", collectionId: "col_products", collectionName: "products", title: "PoE供电模块 8口", price: 459, category: "网络设备", stock: 180, created: "2026-02-25T08:00:00.000Z", updated: "2026-03-05T09:00:00.000Z" },
    { id: "pd_017", collectionId: "col_products", collectionName: "products", title: "蓝牙音箱 Cube", price: 199, category: "音频", stock: 920, created: "2026-02-28T10:00:00.000Z", updated: "2026-03-14T10:00:00.000Z" },
    { id: "pd_018", collectionId: "col_products", collectionName: "products", title: "显示器支架 双屏", price: 359, category: "配件", stock: 260, created: "2026-03-01T09:00:00.000Z", updated: "2026-03-12T14:00:00.000Z" },
    { id: "pd_019", collectionId: "col_products", collectionName: "products", title: "UPS不间断电源 1500VA", price: 1099, category: "电源设备", stock: 45, created: "2026-03-03T08:30:00.000Z", updated: "2026-03-10T10:00:00.000Z" },
    { id: "pd_020", collectionId: "col_products", collectionName: "products", title: "服务器机柜 42U", price: 4599, category: "网络设备", stock: 12, created: "2026-03-05T10:00:00.000Z", updated: "2026-03-15T09:00:00.000Z" },
    { id: "pd_021", collectionId: "col_products", collectionName: "products", title: "绘图板 Pro 16", price: 2199, category: "外设", stock: 55, created: "2026-03-07T11:00:00.000Z", updated: "2026-03-14T15:00:00.000Z" },
    { id: "pd_022", collectionId: "col_products", collectionName: "products", title: "便携充电器 65W GaN", price: 149, category: "电源设备", stock: 2200, created: "2026-03-08T08:00:00.000Z", updated: "2026-03-16T10:00:00.000Z" },
    { id: "pd_023", collectionId: "col_products", collectionName: "products", title: "WiFi6 Mesh 套装 3只", price: 1299, category: "网络设备", stock: 95, created: "2026-03-10T09:30:00.000Z", updated: "2026-03-16T14:00:00.000Z" },
    { id: "pd_024", collectionId: "col_products", collectionName: "products", title: "防窥屏幕膜 14寸", price: 89, category: "配件", stock: 1800, created: "2026-03-12T10:00:00.000Z", updated: "2026-03-17T08:00:00.000Z" },
    { id: "pd_025", collectionId: "col_products", collectionName: "products", title: "智能门禁读卡器", price: 659, category: "安防设备", stock: 110, created: "2026-03-14T08:00:00.000Z", updated: "2026-03-17T09:00:00.000Z" },
  ],
};

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  console.log(req.method, req.url);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  const path = pathname(req.url);

  if (req.method === "GET" && path === "/api/health") {
    return json(res, { code: 200, message: "OK (mock)" });
  }

  if (req.method === "GET" && path === "/api/collections") {
    return json(res, {
      page: 1,
      perPage: 1000,
      totalItems: COLLECTIONS.length,
      totalPages: 1,
      items: COLLECTIONS,
    });
  }

  const colDetailMatch = path.match(/^\/api\/collections\/([^/]+)$/);
  if (req.method === "GET" && colDetailMatch) {
    const colName = colDetailMatch[1];
    const col = COLLECTIONS.find((c) => c.name === colName || c.id === colName);
    if (col) return json(res, col);
    res.statusCode = 404;
    return json(res, { code: 404, message: `Collection "${colName}" not found` });
  }

  const recordsMatch = path.match(/^\/api\/collections\/([^/]+)\/records$/);
  if (req.method === "GET" && recordsMatch) {
    const colName = recordsMatch[1];
    const url = new URL(req.url, "http://localhost");
    const page = parseInt(url.searchParams.get("page") || "1", 10);
    const perPage = parseInt(url.searchParams.get("perPage") || "20", 10);
    const filter = url.searchParams.get("filter") || "";

    let items = RECORDS[colName] || [];
    if (filter) {
      const titleMatch = filter.match(/title~'([^']*)'/);
      if (titleMatch && titleMatch[1]) {
        const keyword = titleMatch[1].toLowerCase();
        items = items.filter((r) => r.title?.toLowerCase().includes(keyword));
      }
    }

    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
    const start = (page - 1) * perPage;
    const paged = items.slice(start, start + perPage);

    return json(res, { page, perPage, totalItems, totalPages, items: paged });
  }

  res.statusCode = 200;
  json(res, { code: 200, message: "OK (default mock response)" });
});

server.listen(PORT, HOST, () => {
  console.log(`Mock PocketBase health server listening at http://${HOST}:${PORT}`);
});

