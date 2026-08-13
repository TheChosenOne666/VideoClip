import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse } from '@vca/shared';

/**
 * 全局响应拦截器：将所有控制器返回值统一包装为
 * { code: 0, message: 'ok', data } 结构（见 shared/types）。
 * 异常由异常过滤器统一处理（后续补充）。
 */
@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  intercept(_context: ExecutionContext, next: CallHandler<T>): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((data) => ({
        code: 0,
        message: 'ok',
        data: (data ?? null) as T,
      })),
    );
  }
}
