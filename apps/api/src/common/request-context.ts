import { AsyncLocalStorage } from 'async_hooks';

export interface RequestContextData {
  requestId: string;
  userId?: string;
  userEmail?: string;
  roles?: string[];
  ip: string;
  userAgent: string;
  timestamp: Date;
}

export class RequestContext {
  private static readonly storage = new AsyncLocalStorage<RequestContextData>();

  public static run(context: RequestContextData, callback: () => void) {
    this.storage.run(context, callback);
  }

  public static currentContext(): RequestContextData | undefined {
    return this.storage.getStore();
  }

  public static requestId(): string | undefined {
    return this.currentContext()?.requestId;
  }

  public static currentUserId(): string | undefined {
    return this.currentContext()?.userId;
  }
}
