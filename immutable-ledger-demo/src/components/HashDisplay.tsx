import { cn } from '@/lib/utils';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface HashDisplayProps {
  hash: string;
  label?: string;
  variant?: 'default' | 'accent' | 'muted';
  className?: string;
}

export function HashDisplay({ hash, label, variant = 'default', className }: HashDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const truncatedHash = hash.length > 20 
    ? `${hash.slice(0, 10)}...${hash.slice(-10)}`
    : hash;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {label && (
        <span className="text-sm font-medium text-muted-foreground shrink-0">{label}</span>
      )}
      <div className={cn(
        'flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-xs',
        variant === 'default' && 'bg-muted text-foreground',
        variant === 'accent' && 'bg-primary/10 text-primary',
        variant === 'muted' && 'bg-muted/50 text-muted-foreground'
      )}>
        <span className="truncate" title={hash}>{truncatedHash}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0"
          onClick={handleCopy}
        >
          {copied ? (
            <Check className="h-3 w-3 text-success" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
        </Button>
      </div>
    </div>
  );
}
