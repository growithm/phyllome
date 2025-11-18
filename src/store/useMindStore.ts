import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { calculatePhyllotaxisPosition } from '@/lib/phyllotaxis';

export type Node = {
  id: string;
  text: string;
  x: number;
  y: number;
  parentId: string | null;
};

type MindStore = {
  nodes: Node[];
  addNode: (text: string, parentId?: string) => void;
  updateNodeText: (id: string, text: string) => void;
  selectedId: string | null;
  setSelected: (id: string | null) => void;
};

const CENTER_X = 600;
const CENTER_Y = 400;

const getCenter = () => ({
  x: typeof window !== 'undefined' ? window.innerWidth / 2 : 600,
  y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
});

export const useMindStore = create<MindStore>((set, get) => ({
  nodes: [{
    id: 'root',
    text: 'Phyllome',
    ...getCenter(),
    parentId: null,
  }],
  selectedId: null,

  addNode: (text, parentId = 'root') => {
    const currentNodes = get().nodes;
    const newIndex = currentNodes.length - 1; // rootが0なので1から始まる
    const center = getCenter();
    const { x, y } = calculatePhyllotaxisPosition(newIndex, center.x, center.y, 42, 1.15);
    
    set({
      nodes: [...currentNodes, {
        id: uuidv4(),
        text: text || 'New Leaf 🌱',
        x,
        y,
        parentId,
      }],
    });
  },

  updateNodeText: (id, text) => set((state) => ({
    nodes: state.nodes.map(n => n.id === id ? { ...n, text } : n)
  })),

  setSelected: (id) => set({ selectedId: id }),
}));