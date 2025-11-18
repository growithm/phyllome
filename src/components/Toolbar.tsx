// src/components/Toolbar.tsx
'use client';

import { useMindStore } from '@/store/useMindStore';

export default function Toolbar() {
  const addNode = useMindStore((state) => state.addNode);

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex gap-4">
      <button
        onClick={() => addNode('New Leaf 🌱')}
        className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95"
      >
        + Add Leaf
      </button>
    </div>
  );
}