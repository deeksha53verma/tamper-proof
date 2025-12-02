import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { HashDisplay } from '@/components/HashDisplay';
import { useRegisterStore } from '@/store/registerStore';
import { Anchor, ExternalLink, Clock, Blocks, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';

const AnchorPage = () => {
  const [isAnchoring, setIsAnchoring] = useState(false);
  const { entries, anchors, getCurrentMerkleRoot, anchorRoot } = useRegisterStore();
  const { toast } = useToast();
  const merkleRoot = getCurrentMerkleRoot();

  const handleAnchor = async () => {
    if (!merkleRoot) {
      toast({
        title: 'No Entries',
        description: 'Add entries first to create a Merkle root.',
        variant: 'destructive',
      });
      return;
    }

    setIsAnchoring(true);
    
    // Simulate blockchain transaction delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const anchor = anchorRoot();
    setIsAnchoring(false);

    if (anchor) {
      toast({
        title: 'Successfully Anchored!',
        description: `Merkle root anchored in block #${anchor.blockNumber}`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
            <Anchor className="h-4 w-4" />
            Blockchain Anchoring
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Anchor to Blockchain
          </h1>
          <p className="text-muted-foreground">
            Store the Merkle root on the blockchain for immutable proof
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Current State */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Blocks className="h-5 w-5 text-primary" />
                Current Register State
              </CardTitle>
              <CardDescription>
                {entries.length} entries producing the following Merkle root
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {merkleRoot ? (
                <>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Merkle Root to Anchor</p>
                    <div className="p-4 rounded-xl bg-gradient-primary text-primary-foreground">
                      <p className="font-mono text-sm break-all text-center">{merkleRoot}</p>
                    </div>
                  </div>
                  
                  <Button
                    onClick={handleAnchor}
                    disabled={isAnchoring}
                    size="lg"
                    className="w-full bg-gradient-dark hover:opacity-90"
                  >
                    {isAnchoring ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Anchoring to Blockchain...
                      </>
                    ) : (
                      <>
                        <Anchor className="h-4 w-4 mr-2" />
                        Anchor Root to Blockchain
                      </>
                    )}
                  </Button>
                </>
              ) : (
                <div className="text-center py-8">
                  <Blocks className="h-12 w-12 mx-auto mb-4 text-muted-foreground/30" />
                  <p className="text-muted-foreground mb-4">No entries to anchor yet.</p>
                  <Button asChild>
                    <Link to="/add-entry">Add Entries First</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Anchor History */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-accent" />
                Anchor History
              </CardTitle>
              <CardDescription>
                Previously anchored Merkle roots (simulated blockchain transactions)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {anchors.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Anchor className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p>No anchors yet. Anchor your first Merkle root above.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-16">#</TableHead>
                        <TableHead>Merkle Root</TableHead>
                        <TableHead>Transaction Hash</TableHead>
                        <TableHead>Block</TableHead>
                        <TableHead>Timestamp</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {anchors.map((anchor, index) => (
                        <TableRow key={index} className="animate-fade-in">
                          <TableCell className="font-medium">{index + 1}</TableCell>
                          <TableCell>
                            <HashDisplay hash={anchor.merkleRoot} variant="accent" />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <HashDisplay hash={anchor.transactionHash} variant="muted" />
                              <ExternalLink className="h-3 w-3 text-muted-foreground" />
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            #{anchor.blockNumber.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {new Date(anchor.timestamp).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Info Box */}
          <div className="p-6 rounded-xl bg-muted/50 border border-border">
            <h3 className="font-display font-semibold mb-2">How Anchoring Works</h3>
            <p className="text-sm text-muted-foreground">
              In a real implementation, the Merkle root would be written to a public blockchain (e.g., Ethereum, Bitcoin) 
              as transaction data. This creates an immutable, timestamped proof that can be verified by anyone. 
              This demo simulates the anchoring process to illustrate the concept.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnchorPage;
