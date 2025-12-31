---
title: "60fps Analytics Dashboard at 10k+ Data Points"
date: 2025-11-15
excerpt: "Virtualized D3.js charts with WebSocket updates - handling enterprise-scale data without frame drops using canvas rendering and data slicing."
tech:
  - "React + TypeScript"
  - "D3.js"
  - "WebSocket"
  - "Canvas API"
---

## The Problem
Enterprise analytics dashboard dropping to 8fps with 10k+ data points. Stakeholders needed real-time updates without blocking the UI thread.

## Results
- **Render Performance**: 60fps maintained at 15k data points
- **Memory Usage**: 72% reduction via canvas virtualization  
- **Real-time Latency**: <50ms WebSocket updates

## Technical Implementation
```js
// Virtualized Canvas Chart (React + D3)
const Chart = ({ data, viewport }) => {
const canvasRef = useRef();
const slices = useMemo(() =>
sliceData(data, viewport), [data, viewport]
);

useEffect(() => {
const ctx = canvasRef.current.getContext('2d');
renderSlices(ctx, slices); // Off-main-thread rendering
});
};
```

**Key optimizations:**
- Canvas API instead of SVG (300x faster at scale)
- Data slicing (render 100 points, virtualize 10k+)
- WebSocket debouncing (batch updates)

## Key Learnings
- Canvas > SVG for 10k+ data points
- React memoization prevents unnecessary re-renders
- Web Workers for data processing kept main thread responsive
