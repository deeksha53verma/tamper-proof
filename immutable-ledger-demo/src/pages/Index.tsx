import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { InfoCard } from '@/components/InfoCard';
import { Database, Hash, GitBranch, Anchor, Shield, ArrowRight, Blocks, Lock } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        
        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 animate-fade-in">
              <Blocks className="h-4 w-4" />
              Blockchain Technology Demo
            </div>
            
            {/* Title */}
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
              Tamper-Evident Register
              <span className="block text-gradient">using Blockchain</span>
            </h1>
            
            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              This prototype demonstrates how entries are hashed, combined into a Merkle root, and anchored on a blockchain. 
              <strong className="text-foreground"> Any modification to past entries becomes instantly detectable.</strong>
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow">
                <Link to="/add-entry">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/learn">
                  Learn How It Works
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Illustration Section */}
      <section className="py-16 border-y border-border bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
            {[
              { icon: Database, label: 'Entry', color: 'bg-primary/10 text-primary' },
              { icon: ArrowRight, label: '', color: 'text-muted-foreground' },
              { icon: Hash, label: 'Hash', color: 'bg-accent/10 text-accent' },
              { icon: ArrowRight, label: '', color: 'text-muted-foreground' },
              { icon: GitBranch, label: 'Merkle Tree', color: 'bg-secondary text-secondary-foreground' },
              { icon: ArrowRight, label: '', color: 'text-muted-foreground' },
              { icon: Anchor, label: 'Blockchain', color: 'bg-gradient-primary text-primary-foreground' },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={`p-4 rounded-xl ${item.color}`}>
                  <item.icon className="h-6 w-6" />
                </div>
                {item.label && <span className="text-sm font-medium text-muted-foreground">{item.label}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A step-by-step journey through blockchain-based data integrity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <InfoCard
              icon={Database}
              title="1. Add Entries"
              description="Input records into the register. Each entry is timestamped and stored securely."
            />
            <InfoCard
              icon={Hash}
              title="2. Hash Generation"
              description="SHA-256 creates a unique fingerprint for each entry. Any change produces a completely different hash."
            />
            <InfoCard
              icon={GitBranch}
              title="3. Merkle Tree"
              description="Hashes are organized into a binary tree structure, producing a single root hash."
            />
            <InfoCard
              icon={Anchor}
              title="4. Blockchain Anchor"
              description="The Merkle root is anchored to a blockchain, creating an immutable timestamp proof."
            />
            <InfoCard
              icon={Shield}
              title="5. Tamper Detection"
              description="Any modification to entries changes the computed root, failing verification against the anchor."
            />
            <InfoCard
              icon={Lock}
              title="6. Data Integrity"
              description="Trust is established through cryptographic proof, not central authority."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-dark text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Ready to Explore?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Try adding entries, building the Merkle tree, and testing tamper detection yourself.
          </p>
          <Button asChild size="lg" variant="secondary" className="shadow-lg">
            <Link to="/add-entry">
              Start Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
