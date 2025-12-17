import { PNode } from '@/types/pnode';
import { motion } from 'framer-motion';
import { X, Copy, MapPin, Clock, HardDrive, Network, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from './StatusBadge';
import { useToast } from '@/components/ui/use-toast';
import { formatDistanceToNow } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface NodeDetailPanelProps {
  node: PNode | null;
  onClose: () => void;
}

export function NodeDetailPanel({ node, onClose }: NodeDetailPanelProps) {
  const { toast } = useToast();

  if (!node) return null;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied!',
      description: `${label} copied to clipboard`,
      duration: 2000,
    });
  };

  // Mock uptime data for the last 24 hours
  const uptimeData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}h`,
    uptime: 85 + Math.random() * 15,
  }));

  const storagePercentage = (node.storageUsed / node.storageAvailable) * 100;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 bottom-0 w-full md:w-[600px] glass-panel border-l-2 border-cyan/30 z-50 overflow-y-auto"
      >
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <code className="font-mono text-xl text-cyan font-bold">
                  {node.id}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(node.id, 'Node ID')}
                  className="h-8 w-8 p-0 hover:bg-cyan/20"
                >
                  <Copy className="h-4 w-4 text-[#e8edf5]/60" />
                </Button>
              </div>
              <StatusBadge status={node.status} />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0 hover:bg-cyan/20"
            >
              <X className="h-5 w-5 text-[#e8edf5]/60" />
            </Button>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-space-dark/60 rounded-lg p-4 border border-cyan/20">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-cyan" />
                <span className="text-xs font-sans text-[#e8edf5]/60 uppercase">Uptime</span>
              </div>
              <span className="text-2xl font-display font-bold text-[#e8edf5]">
                {node.uptime.toFixed(1)}%
              </span>
            </div>

            <div className="bg-space-dark/60 rounded-lg p-4 border border-cyan/20">
              <div className="flex items-center gap-2 mb-2">
                <Network className="h-4 w-4 text-cyan" />
                <span className="text-xs font-sans text-[#e8edf5]/60 uppercase">Peers</span>
              </div>
              <span className="text-2xl font-display font-bold text-[#e8edf5]">
                {node.peerConnections}
              </span>
            </div>

            <div className="bg-space-dark/60 rounded-lg p-4 border border-cyan/20">
              <div className="flex items-center gap-2 mb-2">
                <HardDrive className="h-4 w-4 text-cyan" />
                <span className="text-xs font-sans text-[#e8edf5]/60 uppercase">Latency</span>
              </div>
              <span className="text-2xl font-display font-bold text-[#e8edf5]">
                {node.latency.toFixed(0)}ms
              </span>
            </div>

            <div className="bg-space-dark/60 rounded-lg p-4 border border-cyan/20">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4 text-cyan" />
                <span className="text-xs font-sans text-[#e8edf5]/60 uppercase">Location</span>
              </div>
              <span className="text-sm font-sans font-semibold text-[#e8edf5]">
                {node.location.city}
              </span>
            </div>
          </div>

          {/* Address */}
          <div className="bg-space-dark/60 rounded-lg p-4 border border-cyan/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-sans text-[#e8edf5]/60 uppercase">Address</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(node.address, 'Address')}
                className="h-6 px-2 hover:bg-cyan/20"
              >
                <Copy className="h-3 w-3 mr-1 text-[#e8edf5]/60" />
                <span className="text-xs">Copy</span>
              </Button>
            </div>
            <code className="font-mono text-sm text-cyan">
              {node.address}
            </code>
          </div>

          {/* Storage Breakdown */}
          <div className="bg-space-dark/60 rounded-lg p-4 border border-cyan/20">
            <h4 className="text-sm font-sans font-semibold text-[#e8edf5] mb-4 uppercase">
              Storage Breakdown
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#e8edf5]/60 font-sans">Used</span>
                <span className="font-mono text-[#e8edf5]">
                  {Math.round(node.storageUsed)} GB
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#e8edf5]/60 font-sans">Available</span>
                <span className="font-mono text-[#e8edf5]">
                  {Math.round(node.storageAvailable)} GB
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold">
                <span className="text-[#e8edf5]/60 font-sans">Total</span>
                <span className="font-mono text-cyan">
                  {Math.round(node.storageUsed + node.storageAvailable)} GB
                </span>
              </div>
              <div className="w-full h-3 bg-space-darker rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan to-neon-green transition-all duration-500"
                  style={{ width: `${storagePercentage}%` }}
                />
              </div>
              <div className="text-center text-xs text-[#e8edf5]/60 font-sans">
                {storagePercentage.toFixed(1)}% utilized
              </div>
            </div>
          </div>

          {/* Uptime Chart */}
          <div className="bg-space-dark/60 rounded-lg p-4 border border-cyan/20">
            <h4 className="text-sm font-sans font-semibold text-[#e8edf5] mb-4 uppercase">
              24-Hour Uptime History
            </h4>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={uptimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 212, 255, 0.1)" />
                <XAxis
                  dataKey="hour"
                  stroke="#e8edf5"
                  style={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }}
                />
                <YAxis
                  stroke="#e8edf5"
                  style={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }}
                  domain={[80, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 14, 26, 0.9)',
                    border: '1px solid rgba(0, 212, 255, 0.3)',
                    borderRadius: '8px',
                    fontFamily: 'JetBrains Mono',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="uptime"
                  stroke="#00d4ff"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Metadata */}
          <div className="bg-space-dark/60 rounded-lg p-4 border border-cyan/20 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-sans text-[#e8edf5]/60 uppercase">Version</span>
              <code className="font-mono text-sm text-cyan">{node.version}</code>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-sans text-[#e8edf5]/60 uppercase flex items-center gap-2">
                <Calendar className="h-3 w-3" />
                Joined
              </span>
              <span className="font-sans text-sm text-[#e8edf5]">
                {formatDistanceToNow(node.joinedAt, { addSuffix: true })}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-sans text-[#e8edf5]/60 uppercase flex items-center gap-2">
                <Clock className="h-3 w-3" />
                Last Seen
              </span>
              <span className="font-sans text-sm text-[#e8edf5]">
                {formatDistanceToNow(node.lastSeen, { addSuffix: true })}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
