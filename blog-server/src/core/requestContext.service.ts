import { Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'node:async_hooks';

export interface RequestContextStore {
  requestId: string;
  startTime: number;
}

/**
 * Request上下文，获取requestID等
 */
@Injectable()
export class RequestContextService {
  private readonly als = new AsyncLocalStorage<RequestContextStore>();

  /**
   * 在请求上下文中执行后续逻辑
   */
  run<T>(store: RequestContextStore, callback: () => T): T {
    return this.als.run(store, callback);
  }

  /**
   * 获取完整上下文；非请求链路中为 undefined
   */
  getStore(): RequestContextStore | undefined {
    return this.als.getStore();
  }

  /**
   * 获取当前请求 ID；不存在时返回 '-'
   */
  getRequestId(): string {
    return this.als.getStore()?.requestId ?? '-';
  }

  /**
   * 获取请求开始时间戳
   */
  getStartTime(): number | undefined {
    return this.als.getStore()?.startTime;
  }

  /**
   * 获取当前请求已耗时（毫秒）
   */
  getElapsedMs(): number | undefined {
    const startTime = this.als.getStore()?.startTime;
    return startTime === undefined
      ? undefined
      : Math.round(performance.now() - startTime);
  }
}