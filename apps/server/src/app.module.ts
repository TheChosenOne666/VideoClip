import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { HealthModule } from './modules/health/health.module';

/**
 * 根模块。M0.1 仅挂载基础设施模块（配置、Prisma、健康检查）。
 * 业务模块（auth/project/...）将在后续 Phase 0 子模块中按需引入。
 */
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ['.env'] }),
    PrismaModule,
    HealthModule,
  ],
})
export class AppModule {}
