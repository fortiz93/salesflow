const SIMULATED_DELAY_MS = 220;

export const simulateNetworkLatency = (): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));

export class LocalStorageCollection<T extends { id: string }> {
  private readonly storageKey: string;
  private readonly seedData: T[];

  constructor(storageKey: string, seedData: T[]) {
    this.storageKey = storageKey;
    this.seedData = seedData;
    this.ensureSeeded();
  }

  private ensureSeeded(): void {
    const existing = localStorage.getItem(this.storageKey);
    if (!existing) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.seedData));
    }
  }

  private readAllSync(): T[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];
      return JSON.parse(raw) as T[];
    } catch {
      return [];
    }
  }

  private writeAllSync(items: T[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  async getAll(): Promise<T[]> {
    await simulateNetworkLatency();
    return this.readAllSync();
  }

  async getById(id: string): Promise<T | null> {
    await simulateNetworkLatency();
    const items = this.readAllSync();
    return items.find((item) => item.id === id) ?? null;
  }

  async insert(item: T): Promise<T> {
    await simulateNetworkLatency();
    const items = this.readAllSync();
    const updated = [item, ...items];
    this.writeAllSync(updated);
    return item;
  }

  async update(id: string, updater: (current: T) => T): Promise<T> {
    await simulateNetworkLatency();
    const items = this.readAllSync();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new Error(`Registro con id "${id}" no encontrado en ${this.storageKey}`);
    }
    const updatedItem = updater(items[index]);
    items[index] = updatedItem;
    this.writeAllSync(items);
    return updatedItem;
  }

  async delete(id: string): Promise<void> {
    await simulateNetworkLatency();
    const items = this.readAllSync();
    const filtered = items.filter((item) => item.id !== id);
    this.writeAllSync(filtered);
  }
}