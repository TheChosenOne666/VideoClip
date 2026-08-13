import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { SERVICE_PORTS, API_PREFIX } from '@vca/shared';

/**
 * 应用入口：创建 NestJS 实例，挂载全局前缀、校验管道、统一响应拦截器。
 * 端口取环境变量 PORT，默认 3001（见 shared/constants）。
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix(API_PREFIX.replace(/^\//, ''));
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: false }),
  );
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.enableCors();

  const port = Number(process.env.PORT ?? SERVICE_PORTS.server);
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`[vca-server] listening on http://localhost:${port}${API_PREFIX}`);
}

void bootstrap();
