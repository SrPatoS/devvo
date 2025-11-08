import { DragonflyDbProvider } from "./dragonflydb.provider";

export enum CacheTTL {
  SHORT = 60, // 1 minuto
  MEDIUM = 300, // 5 minutos
  LONG = 1800, // 30 minutos
  VERY_LONG = 86400, // 24 horas
  USER_SESSION = 3600, // 1 hora
  PRODUCT_LIST = 900, // 15 minutos
  AUTH_TOKEN = 600, // 10 minutos
}

export class DragonflyDbBase {
  protected readonly client = DragonflyDbProvider.getInstance().client;
  private readonly baseKey: string;

  constructor(baseKey: string) {
    this.baseKey = baseKey;
  }

  private serialize(value: any): string {
    return JSON.stringify(value);
  }

  private deserialize<T>(value: string | null): T | null {
    return value ? (JSON.parse(value) as T) : null;
  }

  private buildKey(suffix?: string): string {
    return suffix ? `${this.baseKey}:${suffix}` : this.baseKey;
  }

  async get<T>(suffix: string): Promise<T | null> {
    const result = await this.client.get(this.buildKey(suffix));
    return this.deserialize<T>(result);
  }

  async set<T>(suffix: string, value: T, ttlSeconds?: CacheTTL): Promise<void> {
    const key = this.buildKey(suffix);
    const serialized = this.serialize(value);

    if (ttlSeconds && ttlSeconds > 0) {
      await this.client.set(key, serialized, "EX", ttlSeconds);
    } else {
      await this.client.set(key, serialized);
    }
  }

  async delete(suffix: string): Promise<void> {
    await this.client.del(this.buildKey(suffix));
  }

  async exists(suffix: string): Promise<boolean> {
    return (await this.client.exists(this.buildKey(suffix))) > 0;
  }

  async update<T>(suffix: string, value: T): Promise<void> {
    const key = this.buildKey(suffix);
    const exists = await this.exists(suffix);
    if (!exists) throw new Error(`Chave "${key}" não existe para atualização.`);
    await this.client.set(key, this.serialize(value));
  }

  async increment(suffix: string, amount = 1): Promise<number> {
    return this.client.incrby(this.buildKey(suffix), amount);
  }

  async expire(suffix: string, ttlSeconds: CacheTTL): Promise<void> {
    await this.client.expire(this.buildKey(suffix), ttlSeconds);
  }
}
