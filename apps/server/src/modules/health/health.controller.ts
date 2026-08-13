import { Controller, Get } from '@nestjs/common';

/**
 * 健康检查端点：供 Docker/k8s 探针与 ai-client 跨服务探活使用。
 * GET /api/v1/health → { status: 'ok', service: 'vca-server', ts }
 */
@Controller('health')
export class HealthController {
  @Get()
  check(): { status: string; service: string; ts: string } {
    return {
      status: 'ok',
      service: 'vca-server',
      ts: new Date().toISOString(),
    };
  }
}
