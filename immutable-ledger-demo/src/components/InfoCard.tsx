import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export function InfoCard({ icon: Icon, title, description, className }: InfoCardProps) {
  return (
    <div className={cn(
      'group p-5 rounded-xl border border-border bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-lg',
      className
    )}>
      <div className="flex items-start gap-4">
        <div className="p-2.5 rounded-lg bg-gradient-primary text-primary-foreground shrink-0 group-hover:shadow-glow transition-shadow">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}
