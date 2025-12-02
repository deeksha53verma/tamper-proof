import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { HashDisplay } from '@/components/HashDisplay';
import { useRegisterStore } from '@/store/registerStore';
import { Plus, Database, Hash, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AddEntry = () => {
  const [inputValue, setInputValue] = useState('');
  const [lastEntry, setLastEntry] = useState<{ content: string; hash: string } | null>(null);
  const { entries, addEntry, clearAll } = useRegisterStore();
  const { toast } = useToast();

  const handleAddEntry = () => {
    if (!inputValue.trim()) {
      toast({
        title: 'Empty Entry',
        description: 'Please enter a record to add.',
        variant: 'destructive',
      });
      return;
    }

    const entry = addEntry(inputValue.trim());
    setLastEntry({ content: entry.content, hash: entry.hash });
    setInputValue('');
    
    toast({
      title: 'Entry Added',
      description: `Entry #${entry.id} has been hashed and added to the register.`,
    });
  };

  const handleClear = () => {
    clearAll();
    setLastEntry(null);
    toast({
      title: 'Register Cleared',
      description: 'All entries have been removed.',
    });
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Plus className="h-4 w-4" />
            Add Entry
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Create New Records
          </h1>
          <p className="text-muted-foreground">
            Enter data to hash with SHA-256 and add to the register
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Input Form */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                New Entry
              </CardTitle>
              <CardDescription>
                Type any text to create a new entry. The content will be hashed using SHA-256.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1">
                  <Label htmlFor="entry" className="sr-only">Entry Content</Label>
                  <Input
                    id="entry"
                    placeholder="Enter a record (e.g., 'Transaction: John paid $100 to Alice')"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddEntry()}
                    className="h-12"
                  />
                </div>
                <Button onClick={handleAddEntry} size="lg" className="bg-gradient-primary hover:opacity-90">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Entry
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Last Entry Result */}
          {lastEntry && (
            <Card className="border-primary/30 bg-primary/5 animate-scale-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Hash className="h-5 w-5 text-primary" />
                  Latest Entry Hashed
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Raw Entry</Label>
                  <div className="mt-1 p-3 rounded-lg bg-background border border-border">
                    <p className="font-medium">{lastEntry.content}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">SHA-256 Hash</Label>
                  <div className="mt-1 p-3 rounded-lg bg-secondary/50 font-mono text-sm break-all">
                    {lastEntry.hash}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Entries Table */}
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Entry Register</CardTitle>
                <CardDescription>
                  {entries.length} {entries.length === 1 ? 'entry' : 'entries'} in the register
                </CardDescription>
              </div>
              {entries.length > 0 && (
                <Button variant="outline" size="sm" onClick={handleClear}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {entries.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Database className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p>No entries yet. Add your first record above.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-16">#</TableHead>
                        <TableHead>Content</TableHead>
                        <TableHead>Hash (SHA-256)</TableHead>
                        <TableHead className="w-40">Timestamp</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {entries.map((entry) => (
                        <TableRow key={entry.id} className="animate-fade-in">
                          <TableCell className="font-medium">{entry.id}</TableCell>
                          <TableCell className="max-w-[200px] truncate" title={entry.content}>
                            {entry.content}
                          </TableCell>
                          <TableCell>
                            <HashDisplay hash={entry.hash} variant="muted" />
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {new Date(entry.timestamp).toLocaleTimeString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AddEntry;
