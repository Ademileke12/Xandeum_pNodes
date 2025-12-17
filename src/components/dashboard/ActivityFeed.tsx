import { ActivityEvent } from '@/types/pnode';
import { motion } from 'framer-motion';
import { UserPlus, UserMinus, RefreshCw, HardDrive } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface ActivityFeedProps {
  events: ActivityEvent[];
}

export function ActivityFeed({ events }: ActivityFeedProps) {
  const getIcon = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'join':
        return <UserPlus className="h-4 w-4 text-neon-green" />;
      case 'leave':
        return <UserMinus className="h-4 w-4 text-neon-pink" />;
      case 'version_update':
        return <RefreshCw className="h-4 w-4 text-cyan" />;
      case 'storage_change':
        return <HardDrive className="h-4 w-4 text-neon-amber" />;
    }
  };

  const getEventColor = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'join':
        return 'border-neon-green/30';
      case 'leave':
        return 'border-neon-pink/30';
      case 'version_update':
        return 'border-cyan/30';
      case 'storage_change':
        return 'border-neon-amber/30';
    }
  };

  return (
    <div className="glass-panel rounded-xl p-6 h-[600px] flex flex-col">
      <h3 className="text-lg font-display font-bold text-[#e8edf5] mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan pulse-glow" />
        Live Activity Feed
      </h3>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-cyan/20 scrollbar-track-transparent">
        {events.map((event, index) => (
          <motion.div
            key={`${event.id}-${index}`}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className={`border-l-2 ${getEventColor(event.type)} pl-4 py-2 hover:bg-cyan/5 transition-colors rounded-r`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">{getIcon(event.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <code className="font-mono text-xs text-cyan truncate">
                    {event.nodeId}
                  </code>
                  <span className="text-xs text-[#e8edf5]/40 font-sans">
                    {formatDistanceToNow(event.timestamp, { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm text-[#e8edf5]/80 font-sans">
                  {event.details}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
