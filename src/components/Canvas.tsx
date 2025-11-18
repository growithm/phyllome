'use client';

import { useEffect, useState } from 'react';
import { Stage, Layer, Circle } from 'react-konva';
import { useMindStore } from '@/store/useMindStore';
import Node from './Node';

const Canvas = () => {
  const nodes = useMindStore((state) => state.nodes);

  // ウィンドウサイズに合わせて動的に中心計算
  const [size, setSize] = useState({ width: 1200, height: 800 });
  const centerX = size.width / 2;
  const centerY = size.height / 2;

  useEffect(() => {
    const updateSize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return (
    <Stage width={size.width} height={size.height}>
      <Layer>
        {/* 背景のひまわり風（中心に合わせて移動） */}
        <Circle x={centerX} y={centerY} radius={800} fill="rgba(254, 215, 170, 0.12)" />
        <Circle x={centerX} y={centerY} radius={600} fill="rgba(252, 211, 77, 0.1)" />
        <Circle x={centerX} y={centerY} radius={400} fill="rgba(251, 191, 36, 0.12)" />

        {nodes.map((node) => (
          <Node key={node.id} node={node} centerX={centerX} centerY={centerY} />
        ))}
      </Layer>
    </Stage>
  );
};

export default Canvas;