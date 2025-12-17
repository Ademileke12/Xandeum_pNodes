import { useState, useEffect } from 'react';
import { PNode, NetworkMetrics, ActivityEvent } from '@/types/pnode';
import { generateMockNodes, generateNetworkMetrics, generateActivityEvents } from '@/lib/mock-data';
import { MetricCard } from './MetricCard';
import { SearchBar, FilterState } from './SearchBar';
import { PNodeTable } from './PNodeTable';
import { ActivityFeed } from './ActivityFeed';
import { NodeDetailPanel } from './NodeDetailPanel';
import { Server, Activity, HardDrive, Zap } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

export function Dashboard() {
  const [nodes, setNodes] = useState<PNode[]>([]);
  const [metrics, setMetrics] = useState<NetworkMetrics | null>(null);
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [selectedNode, setSelectedNode] = useState<PNode | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    status: 'all',
    version: 'all',
    storageRange: 'all',
  });

  // Initialize data
  useEffect(() => {
    const initialNodes = generateMockNodes(50);
    setNodes(initialNodes);
    setMetrics(generateNetworkMetrics(initialNodes));
    setEvents(generateActivityEvents(initialNodes, 20));
  }, []);

  // Auto-refresh polling every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const updatedNodes = generateMockNodes(50);
      setNodes(updatedNodes);
      setMetrics(generateNetworkMetrics(updatedNodes));
      
      // Add new event to the top
      const newEvent = generateActivityEvents(updatedNodes, 1)[0];
      setEvents((prev) => [newEvent, ...prev.slice(0, 19)]);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Filter nodes
  const filteredNodes = nodes.filter((node) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      if (
        !node.id.toLowerCase().includes(searchLower) &&
        !node.address.toLowerCase().includes(searchLower)
      ) {
        return false;
      }
    }

    // Status filter
    if (filters.status !== 'all' && node.status !== filters.status) {
      return false;
    }

    // Version filter
    if (filters.version !== 'all' && node.version !== filters.version) {
      return false;
    }

    // Storage range filter
    if (filters.storageRange !== 'all') {
      const totalStorage = node.storageUsed + node.storageAvailable;
      
      if (filters.storageRange === '0-500') {
        if (totalStorage < 0 || totalStorage > 500) return false;
      } else if (filters.storageRange === '500-1000') {
        if (totalStorage < 500 || totalStorage > 1000) return false;
      } else if (filters.storageRange === '1000+') {
        if (totalStorage < 1000) return false;
      }
    }

    return true;
  });

  const uniqueVersions = Array.from(new Set(nodes.map((n) => n.version))).sort().reverse();

  return (
    <div className="min-h-screen bg-gradient-to-br from-space-dark via-space-darker to-space-dark relative overflow-hidden">
      {/* Scanline effect */}
      <div className="absolute inset-0 scanline pointer-events-none opacity-30" />
      
      {/* Ambient glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-5xl font-display font-bold text-[#e8edf5] tracking-tight">
            Xandeum pNode Analytics
          </h1>
          <p className="text-[#e8edf5]/60 font-sans">
            Real-time monitoring of the distributed storage network
          </p>
        </div>

        {/* Network Overview Metrics */}
        {metrics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Active pNodes"
              value={metrics.activeNodes}
              suffix={`/ ${metrics.totalNodes}`}
              icon={<Server className="h-6 w-6" />}
              delay={0}
            />
            <MetricCard
              title="Network Health"
              value={metrics.healthScore}
              suffix="%"
              icon={<Activity className="h-6 w-6" />}
              delay={0.1}
            />
            <MetricCard
              title="Total Storage"
              value={metrics.totalStorage.toFixed(1)}
              suffix="TB"
              icon={<HardDrive className="h-6 w-6" />}
              delay={0.2}
            />
            <MetricCard
              title="Gossip Activity"
              value={metrics.gossipActivity}
              suffix="msg/s"
              icon={<Zap className="h-6 w-6" />}
              delay={0.3}
            />
          </div>
        )}

        {/* Search and Filters */}
        <SearchBar
          filters={filters}
          onFilterChange={setFilters}
          versions={uniqueVersions}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* pNode Table */}
          <div className="lg:col-span-2">
            <PNodeTable
              nodes={filteredNodes}
              onNodeSelect={setSelectedNode}
            />
          </div>

          {/* Activity Feed */}
          <div className="lg:col-span-1">
            <ActivityFeed events={events} />
          </div>
        </div>
      </div>

      {/* Node Detail Panel */}
      <AnimatePresence>
        {selectedNode && (
          <NodeDetailPanel
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
