import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRegisterStore } from '@/store/registerStore';
import { sha256, getMerkleProof, verifyMerkleProof, getMerkleRoot } from '@/lib/blockchain';
import { Shield, AlertTriangle, CheckCircle2, XCircle, Edit3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const VerifyPage = () => {
  const { entries, anchors, getHashes } = useRegisterStore();
  const [selectedEntryId, setSelectedEntryId] = useState<string>('');
  const [modifiedContent, setModifiedContent] = useState('');
  const [selectedAnchorIndex, setSelectedAnchorIndex] = useState<string>('');
  const [verificationResult, setVerificationResult] = useState<{
    verified: boolean;
    originalHash: string;
    modifiedHash: string;
    computedRoot: string;
    anchoredRoot: string;
  } | null>(null);

  const selectedEntry = useMemo(() => {
    if (!selectedEntryId) return null;
    return entries.find((e) => e.id === parseInt(selectedEntryId));
  }, [selectedEntryId, entries]);

  const handleSelectEntry = (entryId: string) => {
    setSelectedEntryId(entryId);
    const entry = entries.find((e) => e.id === parseInt(entryId));
    if (entry) {
      setModifiedContent(entry.content);
    }
    setVerificationResult(null);
  };

  const handleVerify = () => {
    if (!selectedEntry || !selectedAnchorIndex) return;

    const anchor = anchors[parseInt(selectedAnchorIndex)];
    if (!anchor) return;

    const originalHash = selectedEntry.hash;
    const modifiedHash = sha256(modifiedContent);
    
    // Create a modified hash list with the tampered entry
    const hashes = getHashes();
    const entryIndex = selectedEntry.id - 1;
    const modifiedHashes = [...hashes];
    modifiedHashes[entryIndex] = modifiedHash;

    // Get proof for the modified entry
    const proof = getMerkleProof(modifiedHashes, entryIndex);
    
    // Compute the root with the modified data
    const computedRoot = getMerkleRoot(modifiedHashes);
    
    // Check if the computed root matches the anchored root
    const verified = computedRoot === anchor.merkleRoot;

    setVerificationResult({
      verified,
      originalHash,
      modifiedHash,
      computedRoot,
      anchoredRoot: anchor.merkleRoot,
    });
  };

  const isContentModified = selectedEntry && modifiedContent !== selectedEntry.content;

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success text-sm font-medium mb-4">
            <Shield className="h-4 w-4" />
            Verification
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Tamper Detection
          </h1>
          <p className="text-muted-foreground">
            Modify an entry and verify against the blockchain anchor
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {entries.length === 0 || anchors.length === 0 ? (
            <Card className="glass-card">
              <CardContent className="py-12 text-center">
                <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="font-display font-semibold mb-2">Prerequisites Missing</h3>
                <p className="text-muted-foreground mb-6">
                  {entries.length === 0 
                    ? 'You need to add entries first.' 
                    : 'You need to anchor entries to the blockchain first.'}
                </p>
                <div className="flex gap-4 justify-center">
                  {entries.length === 0 && (
                    <Button asChild>
                      <Link to="/add-entry">Add Entries</Link>
                    </Button>
                  )}
                  {entries.length > 0 && anchors.length === 0 && (
                    <Button asChild>
                      <Link to="/anchor">Anchor Entries</Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Selection */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit3 className="h-5 w-5 text-primary" />
                    Select & Modify Entry
                  </CardTitle>
                  <CardDescription>
                    Choose an entry to tamper with and an anchor point to verify against
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Select Entry</Label>
                      <Select value={selectedEntryId} onValueChange={handleSelectEntry}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose an entry..." />
                        </SelectTrigger>
                        <SelectContent>
                          {entries.map((entry) => (
                            <SelectItem key={entry.id} value={entry.id.toString()}>
                              #{entry.id}: {entry.content.slice(0, 30)}...
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Select Anchor Point</Label>
                      <Select value={selectedAnchorIndex} onValueChange={setSelectedAnchorIndex}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose an anchor..." />
                        </SelectTrigger>
                        <SelectContent>
                          {anchors.map((anchor, index) => (
                            <SelectItem key={index} value={index.toString()}>
                              Anchor #{index + 1} - Block #{anchor.blockNumber}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {selectedEntry && (
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm text-muted-foreground">Original Content</Label>
                        <div className="mt-1 p-3 rounded-lg bg-muted/50 text-sm">
                          {selectedEntry.content}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="modified">Modified Content (try changing it!)</Label>
                        <Input
                          id="modified"
                          value={modifiedContent}
                          onChange={(e) => {
                            setModifiedContent(e.target.value);
                            setVerificationResult(null);
                          }}
                          className={isContentModified ? 'border-destructive' : ''}
                        />
                        {isContentModified && (
                          <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                            <AlertTriangle className="h-3 w-3" />
                            Content has been modified
                          </p>
                        )}
                      </div>

                      <Button
                        onClick={handleVerify}
                        disabled={!selectedAnchorIndex}
                        size="lg"
                        className="w-full"
                      >
                        <Shield className="h-4 w-4 mr-2" />
                        Verify Against Blockchain
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Verification Result */}
              {verificationResult && (
                <Card
                  className={`animate-scale-in border-2 ${
                    verificationResult.verified
                      ? 'border-success bg-success/5'
                      : 'border-destructive bg-destructive/5'
                  }`}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      {verificationResult.verified ? (
                        <>
                          <CheckCircle2 className="h-6 w-6 text-success" />
                          <span className="text-success">Verification Successful</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-6 w-6 text-destructive" />
                          <span className="text-destructive">Verification Failed</span>
                        </>
                      )}
                    </CardTitle>
                    <CardDescription>
                      {verificationResult.verified
                        ? 'Entry is authentic and matches the blockchain anchor.'
                        : 'Entry was altered! The computed root does not match the anchored root.'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="p-4 rounded-lg bg-background border border-border">
                        <p className="text-xs text-muted-foreground mb-1">Original Hash</p>
                        <p className="font-mono text-xs break-all">{verificationResult.originalHash}</p>
                      </div>
                      <div className={`p-4 rounded-lg border ${
                        verificationResult.originalHash === verificationResult.modifiedHash
                          ? 'bg-success/10 border-success/30'
                          : 'bg-destructive/10 border-destructive/30'
                      }`}>
                        <p className="text-xs text-muted-foreground mb-1">Modified Hash</p>
                        <p className="font-mono text-xs break-all">{verificationResult.modifiedHash}</p>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className={`p-4 rounded-lg border ${
                        verificationResult.verified
                          ? 'bg-success/10 border-success/30'
                          : 'bg-destructive/10 border-destructive/30'
                      }`}>
                        <p className="text-xs text-muted-foreground mb-1">Computed Merkle Root</p>
                        <p className="font-mono text-xs break-all">{verificationResult.computedRoot}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
                        <p className="text-xs text-muted-foreground mb-1">Anchored Root (On-Chain)</p>
                        <p className="font-mono text-xs break-all">{verificationResult.anchoredRoot}</p>
                      </div>
                    </div>

                    {!verificationResult.verified && (
                      <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                        <p className="text-sm font-medium text-destructive flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4" />
                          Tampering Detected!
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          The modification changed the hash, which propagated through the Merkle tree 
                          resulting in a different root hash than what was anchored on the blockchain.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyPage;
