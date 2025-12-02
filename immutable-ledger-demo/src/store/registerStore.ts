import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Entry, BlockchainAnchor, sha256, getMerkleRoot, generateTransactionHash, generateBlockNumber } from '@/lib/blockchain';

interface RegisterState {
  entries: Entry[];
  anchors: BlockchainAnchor[];
  addEntry: (content: string) => Entry;
  anchorRoot: () => BlockchainAnchor | null;
  getHashes: () => string[];
  getCurrentMerkleRoot: () => string;
  clearAll: () => void;
}

export const useRegisterStore = create<RegisterState>()(
  persist(
    (set, get) => ({
      entries: [],
      anchors: [],
      
      addEntry: (content: string) => {
        const hash = sha256(content);
        const newEntry: Entry = {
          id: get().entries.length + 1,
          content,
          hash,
          timestamp: new Date(),
        };
        
        set((state) => ({
          entries: [...state.entries, newEntry],
        }));
        
        return newEntry;
      },
      
      anchorRoot: () => {
        const hashes = get().getHashes();
        if (hashes.length === 0) return null;
        
        const merkleRoot = getMerkleRoot(hashes);
        const anchor: BlockchainAnchor = {
          merkleRoot,
          transactionHash: generateTransactionHash(),
          timestamp: new Date(),
          blockNumber: generateBlockNumber(),
        };
        
        set((state) => ({
          anchors: [...state.anchors, anchor],
        }));
        
        return anchor;
      },
      
      getHashes: () => get().entries.map((e) => e.hash),
      
      getCurrentMerkleRoot: () => {
        const hashes = get().getHashes();
        return getMerkleRoot(hashes);
      },
      
      clearAll: () => set({ entries: [], anchors: [] }),
    }),
    {
      name: 'register-storage',
    }
  )
);
