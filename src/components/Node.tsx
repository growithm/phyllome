// src/components/Node.tsx
'use client';

import { Group, Circle, Text, RegularPolygon } from 'react-konva';
import { useMindStore } from '@/store/useMindStore';

interface Props {
  node: any;
  centerX: number;
  centerY: number;
}

const Node = ({ node, centerX, centerY }: Props) => {
  const { setSelected, selectedId } = useMindStore();
  const isRoot = node.id === 'root';
  const isSelected = selectedId === node.id;

  const pos = isRoot 
    ? { x: centerX, y: centerY }
    : { x: node.x, y: node.y };

  return (
    <Group x={pos.x} y={pos.y}>
      {/* 光の輪（根ノードだけ） */}
      {isRoot && (
        <>
          <Circle radius={80} fillRadialGradientStartRadius={0} fillRadialGradientEndRadius={80}
            fillRadialGradientColorStops={[0, '#fbbf24', 0.5, '#f59e0b', 1, '#d97706']}
            opacity={0.6} />
          <Circle radius={100} stroke="#fcd34d" strokeWidth={8} opacity={0.4} />
        </>
      )}

      {/* 葉の影 */}
      <Circle radius={52} fill="rgba(0,0,0,0.15)" offsetX={6} offsetY={8} />

      {/* 葉本体（根は黄金、それ以外はエメラルドグラデ） */}
      <Circle
        radius={48}
        fillRadialGradientStartRadius={0}
        fillRadialGradientEndRadius={48}
        fillRadialGradientColorStops={
          isRoot 
            ? [0, '#ffeeba', 0.5, '#fde047', 1, '#f59e0b']
            : [0, '#86efac', 0.6, '#10b981', 1, '#059669']
        }
        stroke={isSelected ? '#fbbf24' : isRoot ? '#b45309' : '#064e3b'}
        strokeWidth={isSelected ? 6 : 4}
        shadowBlur={25}
        shadowColor="rgba(0,0,0,0.4)"
        shadowOffsetX={5}
        shadowOffsetY={7}
      />

      {/* 葉脈っぽい六角形（おしゃれ用） */}
      {!isRoot && (
        <RegularPolygon
          sides={6}
          radius={20}
          fill="rgba(255,255,255,0.15)"
          rotation={30}
        />
      )}

      {/* テキスト */}
      <Text
        text={node.text}
        fontSize={isRoot ? 24 : 17}
        fontFamily="'Georgia', serif"
        fontStyle="italic"
        fill={isRoot ? '#92400e' : 'white'}
        align="center"
        verticalAlign="middle"
        width={96}
        height={96}
        offsetX={48}
        offsetY={48}
        shadowColor="rgba(0,0,0,0.5)"
        shadowBlur={8}
        listening={false}
      />

      {/* 選択時のパルスリング */}
      {isSelected && (
        <Circle
          radius={55}
          stroke="#fbbf24"
          strokeWidth={4}
          opacity={0.8}
          animation={{
            duration: 2,
            easing: 'linear',
            loop: true,
          }}
        />
      )}
    </Group>
  );
};

export default Node;