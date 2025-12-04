// src/test/Optimization.test.tsx

import React, { useState, useEffect } from 'react';
import { perfMonitor } from '../utils/performance';

// 性能测试组件
const OptimizationTest: React.FC = () => {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [fps, setFps] = useState(0);
  const [renderCount, setRenderCount] = useState(0);

  // FPS 计算
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let fpsUpdateInterval: number;

    const updateFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) { // 每秒更新一次
        const currentFps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        setFps(currentFps);
        frameCount = 0;
        lastTime = currentTime;
      }
      
      fpsUpdateInterval = requestAnimationFrame(updateFPS);
    };

    fpsUpdateInterval = requestAnimationFrame(updateFPS);

    return () => {
      cancelAnimationFrame(fpsUpdateInterval);
    };
  }, []);

  // 渲染计数器
  useEffect(() => {
    setRenderCount(prev => prev + 1);
  });

  // 执行性能测试
  const runPerformanceTest = () => {
    const results: string[] = [];
    
    // 测试事件选择函数性能
    perfMonitor.mark('eventSelectionStart');
    const events = Array.from({ length: 100 }, (_, i) => {
      return PerformanceMonitor.getInstance();
    });
    perfMonitor.mark('eventSelectionEnd');
    const eventSelectionTime = perfMonitor.measure('eventSelection', 'eventSelectionStart', 'eventSelectionEnd');
    results.push(`事件选择函数性能: ${eventSelectionTime.toFixed(2)}ms`);
    
    // 测试概念获取性能
    perfMonitor.mark('conceptLookupStart');
    for (let i = 0; i < 1000; i++) {
      // 模拟概念查找
      const concepts = ['loss_aversion', 'framing', 'anchoring', 'time_discounting', 'sunk_cost'];
      const concept = concepts[i % concepts.length];
    }
    perfMonitor.mark('conceptLookupEnd');
    const conceptLookupTime = perfMonitor.measure('conceptLookup', 'conceptLookupStart', 'conceptLookupEnd');
    results.push(`概念查找性能: ${conceptLookupTime.toFixed(2)}ms`);
    
    setTestResults(results);
    
    // 清理
    setTimeout(() => {
      perfMonitor.clear();
    }, 1000);
  };

  const runMemoryTest = () => {
    // 模拟内存使用测试
    const largeArray = new Array(10000).fill(0).map((_, i) => ({
      id: i,
      name: `TestItem${i}`,
      value: Math.random()
    }));
    
    // 检查数组大小
    const size = largeArray.length;
    setTestResults(prev => [...prev, `内存测试 - 数组大小: ${size}`]);
    
    // 手动触发垃圾回收（如果可用）
    if ((window as any).gc) {
      (window as any).gc();
      setTestResults(prev => [...prev, '垃圾回收已触发']);
    } else {
      setTestResults(prev => [...prev, '浏览器不支持手动垃圾回收']);
    }
  };

  return (
    <div className="optimization-test">
      <h2>性能优化测试</h2>
      <div className="test-controls">
        <button onClick={runPerformanceTest}>运行性能测试</button>
        <button onClick={runMemoryTest}>运行内存测试</button>
      </div>
      
      <div className="test-results">
        <h3>测试结果:</h3>
        <ul>
          {testResults.map((result, index) => (
            <li key={index}>{result}</li>
          ))}
        </ul>
      </div>
      
      <div className="performance-metrics">
        <p>当前FPS: {fps}</p>
        <p>组件重渲染次数: {renderCount}</p>
      </div>
      
      <div className="optimization-tips">
        <h3>优化建议:</h3>
        <ul>
          <li>使用 React.memo 避免不必要的组件重渲染</li>
          <li>使用 useCallback 和 useMemo 优化函数和值的计算</li>
          <li>合理使用虚拟滚动处理大量数据</li>
          <li>优化图片加载和缓存策略</li>
          <li>使用 CSS transform 和 opacity 实现动画</li>
        </ul>
      </div>
    </div>
  );
};

export default OptimizationTest;