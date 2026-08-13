/**
 * 跨服务共享常量。
 * 端口、API 前缀、存储默认值、内部鉴权头等均在此集中定义，避免散落硬编码。
 */

/** 各服务默认端口（本地开发） */
export const SERVICE_PORTS = {
  web: 5173,
  server: 3001,
  aiWorker: 8001,
  render: 3002,
} as const;

/** REST API 统一前缀 */
export const API_PREFIX = '/api/v1';

/** 本地存储默认根目录（相对进程启动目录） */
export const DEFAULT_STORAGE_DIR = './data/media';

/** 内部服务间鉴权请求头名称 */
export const INTERNAL_TOKEN_HEADER = 'X-Internal-Token';

/** 视频角色 */
export const VIDEO_ROLE = {
  SOURCE: 'source',
  OUTPUT: 'output',
  INTERMEDIATE: 'intermediate',
  REFERENCE: 'reference',
} as const;

/** 任务状态机取值 */
export const TASK_STATUS = {
  PENDING: 'pending',
  RUNNING: 'running',
  DONE: 'done',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
} as const;
