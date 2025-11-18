'use client';

import Canvas from '@/components/Canvas';
import Toolbar from '@/components/Toolbar';

export default function Home() {
  return (
    <main className="w-screen h-screen bg-gradient-to-br from-amber-50 via-emerald-50 to-teal-100 overflow-hidden relative">
      {/* 微かな葉脈背景 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-green-500 to-transparent" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-green-400 to-transparent" />
      </div>
      <Toolbar />
      <Canvas />
    </main>
  );
}