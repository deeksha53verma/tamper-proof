import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HashDisplay } from '@/components/HashDisplay';
import { MerkleTreeVisualization } from '@/components/MerkleTreeVisualization';
import { useRegisterStore } from '@/store/registerStore';
import { GitBranch, Layers, Hash } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const MerkleTreePage = () => {
  const { entries, getCurrentMerkleRoot, getHashes } = useRegisterStore();
  const hashes = getHashes();
  const merkleRoot = getCurrentMerkleRoot();

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            <GitBranch className="h-4 w-4" />
            Merkle Tree
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Merkle Tree Visualization
          </h1>
          <p className="text-muted-foreground">
            See how entry hashes combine to form a single root hash
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* Merkle Root Display */}
          <Card className="glass-card border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hash className="h-5 w-5 text-primary" />
                Current Merkle Root
              </CardTitle>
              <CardDescription>
                This single hash represents all {entries.length} entries in the register
              </CardDescription>
            </CardHeader>
            <CardContent>
              {merkleRoot ? (
                <div className="p-4 rounded-xl bg-gradient-primary text-primary-foreground">
                  <p className="font-mono text-sm md:text-base break-all text-center">
                    {merkleRoot}
                  </p>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">No entries yet. Add entries to generate a Merkle root.</p>
                  <Button asChild>
                    <Link to="/add-entry">Add Entries</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tree Visualization */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-accent" />
                Tree Structure
              </CardTitle>
              <CardDescription>
                Hover over nodes to see full hash values. The tree rebuilds automatically when entries change.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MerkleTreeVisualization hashes={hashes} className="min-h-[300px]" />
            </CardContent>
          </Card>

          {/* Leaf Nodes */}
          {entries.length > 0 && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Leaf Nodes (Entry Hashes)</CardTitle>
                <CardDescription>
                  These are the foundation of the Merkle tree - each entry's SHA-256 hash
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {entries.map((entry) => (
                    <div
                      key={entry.id}
                      className="p-3 rounded-lg bg-accent/10 border border-accent/20 animate-fade-in"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded bg-accent/20 text-xs font-medium">
                          #{entry.id}
                        </span>
                        <span className="text-sm truncate text-muted-foreground" title={entry.content}>
                          {entry.content}
                        </span>
                      </div>
                      <HashDisplay hash={entry.hash} variant="muted" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default MerkleTreePage;
