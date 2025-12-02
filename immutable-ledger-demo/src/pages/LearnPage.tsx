import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { InfoCard } from '@/components/InfoCard';
import { Hash, GitBranch, Anchor, Shield, Lock, Fingerprint, Link2, Database } from 'lucide-react';

const concepts = [
  {
    icon: Hash,
    title: 'What is Hashing?',
    description: 'A hash function converts any data into a fixed-size string of characters. Even a tiny change produces a completely different output, making it perfect for detecting modifications.',
    details: 'SHA-256 produces a 64-character hexadecimal string. The same input always produces the same output, but you cannot reverse-engineer the original data from the hash.',
  },
  {
    icon: GitBranch,
    title: 'What is a Merkle Tree?',
    description: 'A Merkle tree is a binary tree of hashes. Each leaf node is a hash of data, and each parent node is a hash of its children.',
    details: 'By combining hashes upward, we get a single "root" hash that represents all the data. If any leaf changes, the root changes too.',
  },
  {
    icon: Anchor,
    title: 'Why Store Only the Root?',
    description: 'Storing the entire dataset on a blockchain would be expensive and slow. The Merkle root is a compact fingerprint of all data.',
    details: 'With just the root on-chain, we can verify any individual piece of data using a "Merkle proof" - a short list of hashes showing the path from leaf to root.',
  },
  {
    icon: Shield,
    title: 'How Does Tamper Detection Work?',
    description: 'When verifying data, we recompute its hash and trace it up to the root. If the computed root differs from the stored root, the data was modified.',
    details: 'The cryptographic properties of hash functions make it computationally infeasible to find a modified version of the data that produces the same hash.',
  },
];

const LearnPage = () => {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm font-medium mb-4">
            <Lock className="h-4 w-4" />
            Educational Resources
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Understanding the Technology
          </h1>
          <p className="text-muted-foreground">
            Simple explanations of the cryptographic concepts behind tamper-evident registers
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {/* Core Concepts */}
          <div className="grid gap-6 md:grid-cols-2">
            {concepts.map((concept, index) => (
              <Card key={index} className="glass-card group hover:border-primary/30 transition-colors">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-primary text-primary-foreground group-hover:shadow-glow transition-shadow">
                      <concept.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{concept.title}</CardTitle>
                      <CardDescription className="mt-2">{concept.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                    {concept.details}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Visual Flow */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link2 className="h-5 w-5 text-accent" />
                The Complete Flow
              </CardTitle>
              <CardDescription>
                How data integrity is preserved from entry to verification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                {/* Flow Steps */}
                <div className="grid gap-4 md:grid-cols-5">
                  {[
                    { icon: Database, label: 'Data Entry', desc: 'User adds record' },
                    { icon: Fingerprint, label: 'Hash Creation', desc: 'SHA-256 hash generated' },
                    { icon: GitBranch, label: 'Tree Building', desc: 'Hashes combine upward' },
                    { icon: Anchor, label: 'Blockchain Anchor', desc: 'Root stored on-chain' },
                    { icon: Shield, label: 'Verification', desc: 'Integrity proven' },
                  ].map((step, index) => (
                    <div key={index} className="relative flex flex-col items-center text-center">
                      <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 mb-3">
                        <step.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-display font-semibold text-sm mb-1">{step.label}</h4>
                      <p className="text-xs text-muted-foreground">{step.desc}</p>
                      
                      {/* Arrow */}
                      {index < 4 && (
                        <div className="hidden md:block absolute top-8 -right-4 text-primary/50">
                          →
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Properties */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Key Cryptographic Properties</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <InfoCard
                  icon={Fingerprint}
                  title="Deterministic"
                  description="Same input always produces the same hash output."
                  className="border-0 bg-muted/30"
                />
                <InfoCard
                  icon={Shield}
                  title="One-Way"
                  description="Cannot reverse-engineer original data from hash."
                  className="border-0 bg-muted/30"
                />
                <InfoCard
                  icon={Lock}
                  title="Collision Resistant"
                  description="Computationally infeasible to find two inputs with same hash."
                  className="border-0 bg-muted/30"
                />
              </div>
            </CardContent>
          </Card>

          {/* Real World Applications */}
          <div className="p-6 rounded-xl bg-gradient-dark text-primary-foreground">
            <h3 className="font-display font-bold text-xl mb-4">Real-World Applications</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                'Document timestamping',
                'Supply chain tracking',
                'Medical records',
                'Legal evidence',
                'Financial auditing',
                'Academic credentials',
              ].map((app, index) => (
                <div key={index} className="flex items-center gap-2 text-primary-foreground/90">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  {app}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnPage;
