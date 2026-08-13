/**
 * 前后端共享类型定义。
 * 统一 API 响应结构、用户模型、错误码等跨服务契约。
 */

/** 统一 API 响应体：所有 /api/v1 接口均返回此结构 */
export interface ApiResponse<T = unknown> {
  /** 业务错误码，0 表示成功；非 0 见 docs 错误码分段 */
  code: number;
  /** 提示信息 */
  message: string;
  /** 业务数据，失败时通常为 null */
  data: T;
}

/** 登录后返回的用户简档（不含敏感字段） */
export interface UserInfo {
  id: string;
  email: string;
  nickname: string;
  avatar?: string | null;
}

/** 统一分页请求参数 */
export interface PageQuery {
  page?: number;
  pageSize?: number;
}

/** 统一分页响应 */
export interface PageResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
