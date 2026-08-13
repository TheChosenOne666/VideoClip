import express from 'express';
import cors from 'cors';
import { SERVICE_PORTS, INTERNAL_TOKEN_HEADER } from '@vca/shared';

/**
 * Remotion 渲染服务（M0.11 骨架）。
 *
 * - GET  /health  → 健康检查（Docker 探针 + NestJS render-client 探活）
 * - POST /render  → 渲染端点占位（M2 接入 Remotion 合成，接收 JSON props 输出 MP4）
 *
 * 内部调用校验 X-Internal-Token（与 ai-worker 一致）。
 */
const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT ?? SERVICE_PORTS.render);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'vca-render' });
});

app.use((req, _res, next) => {
  if (req.method !== 'GET' && req.headers[INTERNAL_TOKEN_HEADER.toLowerCase()] == null) {
    // 骨架阶段仅做提示，M0.12 再强制校验
    // eslint-disable-next-line no-console
    console.warn('[vca-render] 收到无内部令牌的请求（骨架阶段不拦截）');
  }
  next();
});

// 渲染端点占位：后续接入 @remotion/renderer 的 renderMedia。
app.post('/render', (_req, res) => {
  res.status(501).json({
    code: 1,
    message: 'render not implemented yet (M2 接入 Remotion 合成)',
    data: null,
  });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`[vca-render] listening on http://localhost:${PORT}`);
});
