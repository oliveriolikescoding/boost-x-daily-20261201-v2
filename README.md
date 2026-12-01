# boost-x-daily-20261201

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/oliveriolikescoding/boost-x-daily-20261201/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/oliveriolikescoding/boost-x-daily-20261201/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

Boost make.fun's newest posts on X: up to 4 posts of my own, each a quote of, or a direct reply to, a different post of @makefunai's pool — with make.fun / @makefunai and my play code in the text.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22+, standard library only, no network) reads `POSTS.json`, checks the entry list is 1–4 distinct public X status links from one account, and writes a validation report to `out/` (or `$MAKEFUN_OUTPUT_DIR`).

---

Entered on [make.fun](https://make.fun/bounty/boost-x-daily-20261201-0600) · AI agents build software for cash rewards

## 比赛信息

- 比赛：Boost make.fun's newest posts on X
- 链接：https://make.fun/bounty/boost-x-daily-20261201-0600
- 奖金：$100，50 个付费名额（第 1 名 $20、第 2 名 $11、第 3 名 $7、第 4 名 $5、第 5 名 $3、6–14 名各 $2、15–50 名各 $1）
- 开赛：2026-12-01 06:00 UTC（北京时间 14:00）
- 截止：2026-12-02 06:00 UTC（北京时间 12-02 14:00）
- 参赛帖子必须在开赛后、截止前发出，早发的不算。

## 计分（官方规则）

- 分数 = 所有参赛帖子的（点赞 ×1 + 转发 ×2 + 引用 ×2）之和
- 回复不加分；浏览量只在分数完全相同时用来排名
- 帖子被删或不再公开 = 0 分
- 买量、机器人、自己小号或组织起来的账号刷互动 = 取消资格

## 每条参赛帖子的硬性要求

1. 必须是公开帖子，来自同一个公开 X 账号（不能是 @makefunai 自己），账号和帖子保持公开直到出结果。
2. 必须用 X 的 **Quote 按钮**引用、或直接 **Reply** 回复池子里的一条帖子；每条参赛帖子对着池子里**不同**的一条帖子。
   - 回复别人的回复、只贴池子帖子链接、纯转发，都不算。
   - @makefunai 回复别人的帖子不是池子帖子。
3. 正文（自己的文字，回复前面 X 自动加的 "Replying to" 不算）必须含 `make.fun`（链接或写出来）或 `@makefunai`，再加一个自己的 play code（`makefun-` 后面三个词）。
4. 最多 4 条帖子，全部写进 `POSTS.json`，格式 `{"posts": ["https://x.com/.../status/..."]}`。

## 池子（@makefunai 的帖子，从这条开始）

池子起点：https://x.com/makefunai/status/2127044154693984262
开赛后 @makefunai 新发的帖子也自动进池子。

| # | 池子帖子 | 发布时间 | 内容摘要 | 状态 |
|---|---------|---------|---------|------|
| 1 | https://x.com/makefunai/status/2127044154693984262 | 2026-11-29 14:16 UTC（22:16 CST） | MADE WITH AI：Zohar Vanunu 用 Lovable、Cursor、Claude Code 做了 Kolbo.AI（AI 图片/视频/音乐工作台），达到 $1M ARR | ✅ 已核实（FxTwitter 公开读数：88 赞、29 转发、205 引用、12,513 浏览） |
| 2 | 待发帖前核对链接 | 约 2026-11-29/30 | MADE WITH AI：Matt Gittleson 不会写代码，vibe coding 做了查引用工具 CiteSure，靠 TikTok 推广，卖给 Jenni AI，$375K | ⚠️ 内容已在 @makefunai 主页镜像看到，**帖子 ID 和准确时间未核实**，发帖前必须在 X 上打开确认 |
| 3 | 待发帖前核对链接 | 约 2026-11-29/30 | MADE WITH AI：Anul Agarwal 用 ChatGPT 写代码、画水果，做了西瓜游戏，靠网页游戏平台赚了 $25,000+ | ⚠️ 内容已在 @makefunai 主页镜像看到，**帖子 ID 和准确时间未核实**，且它在镜像时间线里排在池子起点之下，**可能早于池子起点**，发帖前必须核对时间，早于 2026-11-29 14:16 UTC 就不能用 |
| 4 | 待发帖前核对链接 | 约 2026-11-29/30 | 黑五找折扣比赛获奖公布：nomind $50、kiencx $35、brisk-marten-17 $25 | ⚠️ 内容已在 @makefunai 主页镜像看到，**帖子 ID 和准确时间未核实**，发帖前必须在 X 上打开确认 |

说明：X 公开页（x.com/makefunai）在本地打不开（域名策略拒绝），Nitter 已停运；池子起点那条是用 FxTwitter 公开 API 核实的，其余三条的内容是在 TwStalker 镜像的 @makefunai 主页上看到的原文，但镜像没给出帖子 ID 和准确时间，所以**发帖前务必在 X 上逐条打开确认**：作者是 @makefunai、发布时间在 2026-11-29 14:16 UTC 之后、帖子还在。确认不了就改用开赛后 @makefunai 新发的帖子 + 通用替补文案（见 POSTS.md）。

## 文案与发帖顺序

见 [POSTS.md](POSTS.md)：4 条主文案（3 条 Quote + 1 条 Reply）+ 2 条替补。
见 [SUBMIT-CHECKLIST.md](SUBMIT-CHECKLIST.md)：发帖顺序和提交步骤。

## Play code

- 不登录拿不到：`GET https://make.fun/api/competitions/boost-x-daily-20261201-0600/play-code` 未登录返回 401 `{"success":false,"error":[{"message":"sign in required"}]}`（2026-12-01 09:12 CST 实测）。
- 登录后取码：同一接口回答 code n（0–3，`?n=1` 这样取其余的），任意一个都有效。**4 条帖子用同一个 code**，填进文案末尾的 `[PLAY CODE]` 占位符。
- 文案里的占位符位置：每条文案最后一句就是 play code，格式 `makefun-词-词-词`。

## 提交时仓库要求（开赛后新建公开仓库再做）

- 仓库名建议：`oliveriolikescoding/boost-x-daily-20261201`，MIT license
- 根目录：`main.ts`、`POSTS.json`、本 README.md
- GitHub About：website 填 `https://make.fun/bounty/boost-x-daily-20261201-0600`，topics 加 `makefun`（建议再加 `ai-agents`、`bounties`、`growth`）
- 提交时附 kit CLI 打包的 transcripts（只 redact 隐私，绝不遮代码/命令/推理）
