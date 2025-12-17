import { NodeStatus } from '@/types/pnode';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: NodeStatus;
  withPulse?: boolean;
}

export function StatusBadge({ status, withPulse = true }: StatusBadgeProps) {
  const colors = {
    healthy: 'bg-neon-green/20 text-neon-green border-neon-green/50',
    degraded: 'bg-neon-amber/20 text-neon-amber border-neon-amber/50',
    offline: 'bg-neon-pink/20 text-neon-pink border-neon-pink/50',
  };

  const labels = {
    healthy: 'Healthy',
    degraded: 'Degraded',
    offline: 'Offline',
  };

  return (
    <div className="relative inline-flex items-center">
      {withPulse && status === 'healthy' && (
        <span className="absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75 pulse-glow" />
      )}
      <span
        className={cn(
          'relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-sans font-semibold border',
          colors[status]
        )}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current" />
        {labels[status]}
      </span>
    </div>
  );
}
