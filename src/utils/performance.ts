// src/utils/performance.ts

// 性能监控工具
export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private marks: Map<string, number> = new Map();
  private measures: Map<string, number> = new Map();

  private constructor() {}

  public static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  public mark(name: string): void {
    this.marks.set(name, performance.now());
  }

  public measure(name: string, startMark: string, endMark: string): number {
    const startTime = this.marks.get(startMark) || 0;
    const endTime = this.marks.get(endMark) || performance.now();
    const duration = endTime - startTime;
    this.measures.set(name, duration);
    return duration;
  }

  public getMeasure(name: string): number | undefined {
    return this.measures.get(name);
  }

  public getAllMeasures(): Map<string, number> {
    return new Map(this.measures);
  }

  public clear(): void {
    this.marks.clear();
    this.measures.clear();
  }
}

// 使用示例
export const perfMonitor = PerformanceMonitor.getInstance();