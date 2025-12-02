import { useMemo } from 'react';
import { buildMerkleTree, MerkleNode } from '@/lib/blockchain';
import { cn } from '@/lib/utils';

interface MerkleTreeVisualizationProps {
  hashes: string[];
  className?: string;
}

interface TreeLevel {
  nodes: MerkleNode[];
}

function flattenTree(root: MerkleNode | null): TreeLevel[] {
  if (!root) return [];

  const levels: TreeLevel[] = [];
  let currentLevel: MerkleNode[] = [root];

  while (currentLevel.length > 0) {
    levels.push({ nodes: currentLevel });
    const nextLevel: MerkleNode[] = [];
    
    for (const node of currentLevel) {
      if (node.left) nextLevel.push(node.left);
      if (node.right) nextLevel.push(node.right);
    }
    
    currentLevel = nextLevel;
  }

  return levels;
}

export function MerkleTreeVisualization({ hashes, className }: MerkleTreeVisualizationProps) {
  const tree = useMemo(() => buildMerkleTree(hashes), [hashes]);
  const levels = useMemo(() => flattenTree(tree), [tree]);

  if (!tree || hashes.length === 0) {
    return (
      <div className={cn('flex items-center justify-center p-12 rounded-xl border-2 border-dashed border-border', className)}>
        <p className="text-muted-foreground text-center">
          Add entries to see the Merkle tree visualization
        </p>
      </div>
    );
  }

  return (
    <div className={cn('overflow-x-auto', className)}>
      <div className="min-w-fit p-6">
        <div className="flex flex-col items-center gap-6">
          {levels.map((level, levelIndex) => (
            <div key={levelIndex} className="flex flex-col items-center gap-3">
              {/* Level label */}
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {levelIndex === 0 ? 'Merkle Root' : levelIndex === levels.length - 1 ? 'Leaf Nodes (Entry Hashes)' : `Level ${levelIndex}`}
              </span>
              
              {/* Nodes */}
              <div className="flex items-center justify-center gap-4 flex-wrap">
                {level.nodes.map((node, nodeIndex) => (
                  <div
                    key={nodeIndex}
                    className={cn(
                      'relative group animate-scale-in',
                      { 'animation-delay-100': nodeIndex > 0 }
                    )}
                    style={{ animationDelay: `${nodeIndex * 50}ms` }}
                  >
                    <div
                      className={cn(
                        'px-3 py-2 rounded-lg font-mono text-xs transition-all duration-200',
                        levelIndex === 0
                          ? 'bg-gradient-primary text-primary-foreground shadow-glow px-4 py-3 text-sm'
                          : node.isLeaf
                          ? 'bg-accent/20 text-accent-foreground border border-accent/30'
                          : 'bg-secondary text-secondary-foreground'
                      )}
                    >
                      <span className="block max-w-[100px] truncate" title={node.hash}>
                        {node.hash.slice(0, 8)}...
                      </span>
                    </div>
                    
                    {/* Hover tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-popover text-popover-foreground rounded-lg shadow-lg text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap">
                      {node.hash.slice(0, 16)}...{node.hash.slice(-16)}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Connecting lines (simplified) */}
              {levelIndex < levels.length - 1 && (
                <div className="h-6 w-px bg-gradient-to-b from-primary/50 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
