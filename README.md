# video-clip-agent

> **本地优先的 AI 视频剪辑工具** —— 上传长视频，让 AI 理解内容、识别高光、生成剪辑方案，并渲染导出成片。
> Clone 下来装好依赖即可本地运行，**无需任何云服务、容器或账号**。

![local-first](https://img.shields.io/badge/local--first-%E2%9C%93-green)
![database](https://img.shields.io/badge/DB-SQLite%20%7C%20PostgreSQL-blue)
![stack](https://img.shields.io/badge/Node-%E2%89%A5%2020-339933)
![stack](https://img.shields.io/badge/Python-3.11%2B-3776AB)
![license](https://img.shields.io/badge/license-Apache--2.0-blue)

**导航** · [为什么选它](#为什么选它-why) · [能做什么](#能做什么-what-it-does) · [快速开始](#快速开始-quick-start) · [零配置运行](#零配置即可运行-local-first) · [工作原理](#工作原理-how-it-works) · [架构](#架构-architecture) · [技术栈](#技术栈-tech-stack) · [模块与路线图](#模块与路线图-roadmap) · [贡献](#贡献-contributing) · [许可证](#许可证-license)

---

## 为什么选它（Why）

传统剪辑工具要么重（专业 NLE）、要么绑云（上传即付费、多租户、订阅墙）。video-clip-agent 走另一条路：

| 能力 | video-clip-agent | 说明 |
| --- | --- | --- |
| **本地优先** | ✅ | `git clone` 后三步即可跑，不依赖 Docker / 云 / 账号 |
| **无计费 / 无多租户** | ✅（设计） | 去掉订阅、套餐、OSS 私有桶；个人本地使用 |
| **AI 自动内容理解 + 高光识别** | 🚧 规划中 | 上传长视频 → ASR + 内容理解 → 自动拆条 / 识别精彩片段 |
| **爆款分析** | 🚧 规划中 | 上传参考视频 → AI 提取钩子/节奏/字幕/BGM 特征 → 生成特征卡 → 一键应用到目标视频 |
| **多比例同时导出** | 🚧 规划中 | 单次任务同时产出 9:16 / 16:9 / 1:1，适配短视频 / 横屏 / 方形 |
| **可配置 AI 提供商** | 🚧 规划中 | LLM / ASR Key 由用户自备，不强制任何云服务 |
| **模块化架构** | ✅ | Web / Server / AI-Worker / Render 四应用解耦，独立伸缩 |

> 图例：✅ 已实现或已落地 · 🚧 架构已规划，功能开发中。

---

## 能做什么（What it does）

把你的一段长视频（采访、直播、课程、Vlog）交给它：

1. **上传** 长视频到本地（`STORAGE_DRIVER=local`，媒体落在本机 `./data/media`）。
2. **AI 理解**：`ai-worker` 做语音识别（ASR）与内容理解，自动切分片段、标注高光。
3. **生成方案**：基于理解结果产出剪辑方案 / 时间线（ClipPlan + TimelineEvent）。
4. **渲染导出**：`render` 服务用 Remotion 把方案合成为成片，支持多比例导出。

差异化能力是 **爆款分析**：你上传一条想学习的参考视频，AI 提炼它的爆款特征（钩子、节奏、字幕样式、BGM、结构），生成「特征卡」，再一键套用到你的目标视频上——参考视频默认 24 小时内自动删除。

---

## 快速开始（Quick Start）

### 前置要求（Prerequisites）

- **Node ≥ 20**
- **pnpm 9**（包管理，monorepo）
- **Python 3.11+**（仅 `ai-worker` 需要）
- **FFmpeg**（在 `PATH` 中，用于后处理）

### 安装与运行（clone 即跑）

```bash
# 1. 克隆
git clone <your-repo-url> video-clip-agent
cd video-clip-agent

# 2. 安装依赖（monorepo 一次性装全）
pnpm install

# 3. 配置环境变量（已带本地默认值，直接复制即可）
#    注意：Prisma / Nest 从各自运行目录（apps/server）读取 .env，故需放到 apps/server/.env
cp .env.example apps/server/.env

# 4. 初始化本地数据库（SQLite，零外部依赖）
pnpm db:generate   # 生成 Prisma Client
pnpm db:push       # 创建 apps/server/prisma/dev.db 并建表

# 5. 启动（建议开两个终端）
pnpm dev:server    # 后端 API  http://localhost:3001  （/api/v1/health 健康检查）
pnpm dev:web       # 前端      http://localhost:5173
```

完成。无需 Docker、无需起数据库服务。

> **可选**：AI 推理与渲染为独立进程，按需启动：
> ```bash
> pnpm dev:render            # 渲染服务 http://localhost:3002
> # ai-worker：见 apps/ai-worker/README 或使用其 Dockerfile
> ```
> 在未配置 LLM / ASR Key 的情况下，前端与后端骨架仍可启动并访问健康检查接口。

### 配置 AI Key（可选 —— 越多工具越全能）

在 `apps/server/.env` 中填入你自己的 Key（项目不强制任何云服务商）：

```env
# 示例（按需填写，留空则走本地/免费路径）
OPENAI_API_KEY=
# 其它 LLM / ASR 提供商 Key 按同样方式追加
```

---

## 零配置即可运行（Local-First）

这就是「clone 即跑」的底气——默认全部走本地，不碰任何外部服务：

| 能力 | 默认 | 说明 |
| --- | --- | --- |
| **数据库** | SQLite | `DATABASE_URL="file:./dev.db"`，`pnpm db:push` 即建库 |
| **存储** | 本地文件系统 | `STORAGE_DRIVER=local`，媒体落 `./data/media` |
| **鉴权** | 仅邮箱 + 密码 | 无 OAuth、无多租户 |
| **计费** | 无 | 已删除 `Subscription` 模型与用量金额字段 |
| **中间件** | 零必需 | 无 Redis / 无消息队列即可启动后端 |

### 切换到 PostgreSQL（生产部署）

1. 修改 `.env`：`DATABASE_URL="postgresql://user:pass@localhost:5432/vca"`
2. 修改 `apps/server/prisma/schema.prisma` 的 `datasource db { provider = "postgresql" }`
   （并将 `Json` / 数组字段按需改回 Postgres 原生类型）
3. 启动数据库：`pnpm docker:dev`
4. 建表：`pnpm db:migrate`（改用迁移历史）或 `pnpm db:deploy`

> ⚠️ 切换 Postgres 时需把 SQLite 兼容字段（`String` 表示的 Json / 数组）改回原生类型，详见 schema 注释。

---

## 工作原理（How It Works）

```
┌─────────┐    upload     ┌──────────────────┐
│  Web    │ ────────────> │     Server       │   NestJS + Prisma/SQLite
│ (React) │              │  tasks / storage │   统一 API (/api/v1)
└─────────┘              └────────┬─────────┘
                                  │  enqueue job
                                  ▼
                          ┌──────────────────┐
                          │    AI-Worker     │   FastAPI / Python
                          │  ASR / 内容理解   │   剪辑规划 (ClipPlan)
                          └────────┬─────────┘
                                  │  clips + timeline
                                  ▼
                          ┌──────────────────┐
                          │     Render       │   Remotion / Express
                          │  合成 & 渲染      │   多比例导出
                          └────────┬─────────┘
                                   │
                                   ▼
                            ./data/media  ← 本地成片
```

四条服务职责分离：Web 负责交互，Server 负责任务编排与持久化，AI-Worker 负责推理，Render 负责合成。彼此通过内部 API + 共享的 `@vca/shared` 类型通信。

---

## 架构（Architecture）

```
video-clip-agent/
├── apps/
│   ├── web/          # React 18 + Vite + Tailwind + Zustand 前端
│   ├── server/       # NestJS 后端 API（Prisma + SQLite）
│   │   └── prisma/   # schema.prisma（SQLite 兼容，13 张表）
│   ├── ai-worker/    # FastAPI AI 推理服务（Python）
│   └── render/       # Remotion 渲染服务（Node / Express）
├── packages/
│   └── shared/       # 跨服务共享类型与常量（@vca/shared）
├── docs/             # 需求分析 / 方案设计 / UI 设计 / 进度跟踪
├── docker-compose.dev.yml   # 可选：生产级 PostgreSQL / Redis
├── .env.example             # 环境变量模板（含本地默认值）
└── README.md
```

---

## 技术栈（Tech Stack）

| 应用 | 技术 | 说明 |
| --- | --- | --- |
| `apps/web` | React 18 + Vite + Tailwind + Zustand | 前端 |
| `apps/server` | NestJS + Prisma | 主后端 API（默认 SQLite） |
| `apps/ai-worker` | FastAPI（Python） | AI 推理：ASR / 内容理解 / 剪辑规划 |
| `apps/render` | Remotion + Express | 视频渲染合成 |
| `packages/shared` | TypeScript | 跨服务共享类型与常量 |

---

## 模块与路线图（Roadmap）

按 `docs/进度跟踪.md` 推进。当前处于 **Phase 0（脚手架 + 基础设施）**：

| 模块 | 状态 | 备注 |
| --- | --- | --- |
| M0.1 项目脚手架 | ✅ 完成 | pnpm workspace + 4 应用骨架 + Prisma 初始化 + docker-compose + .env.example |
| M0.2 数据库与 Prisma | ✅ 完成 | schema 已在 M0.1 一次性落地（13 张表，SQLite 兼容），`db:push` 实测建库成功 |
| M0.3 认证模块 | ⬜ 待开始 | 本地账号 JWT，仅邮箱 + 密码 |
| M0.4 存储抽象 | ⬜ 待开始 | 本地磁盘默认 + OSS 可选 |
| M0.5 上传模块 | ⬜ 待开始 | |
| M0.6 预处理模块 | ⬜ 待开始 | |
| M0.7 任务调度 | ⬜ 待开始 | |
| M0.8 事件总线 | ⬜ 待开始 | |
| M0.9 基础 UI | ⬜ 待开始 | |
| M0.10 ai-worker 骨架 | ✅ 完成 | FastAPI + /health + 内部鉴权中间件占位 |
| M0.11 render 骨架 | ✅ 完成 | Express + /health + /render 占位 + Remotion 占位组合 |
| M0.12 ai-client 模块 | ⬜ 待开始 | |

**下一步**：M0.3 认证模块 → M0.4 存储抽象 → M0.5 上传。

---

## 常用脚本（根目录）

| 命令 | 作用 |
| --- | --- |
| `pnpm dev:server` / `pnpm dev:web` / `pnpm dev:render` | 启动各服务（开发模式） |
| `pnpm db:generate` | 生成 Prisma Client |
| `pnpm db:push` | 把 schema 推到本地库（骨架阶段推荐，免交互） |
| `pnpm db:migrate` | 生成并执行迁移（生产推荐） |
| `pnpm db:studio` | 打开 Prisma Studio 查看数据 |
| `pnpm build` / `pnpm typecheck` | 全量构建 / 类型检查 |
| `pnpm docker:dev` | 可选：启动 PostgreSQL + Redis 容器 |

---

## 贡献（Contributing）

欢迎提 Issue 与 PR。本地开发流程见上方「快速开始」。改动功能请同步更新 `docs/进度跟踪.md`，文档随代码提交。

---

## 许可证（License）

本项目基于 **Apache License 2.0** 发布。完整文本见仓库根目录的 [`LICENSE`](LICENSE) 文件。

> Apache-2.0 是宽松型（permissive）许可证：允许商用、修改与再分发，只需保留版权与许可声明，且不对贡献者作任何担保。

---

如果这个项目对你有用，**欢迎点个 Star ⭐** —— 本地优先的 AI 剪辑工具需要更多关注。
