import { useState } from 'react';
import { PNode } from '@/types/pnode';
import { StatusBadge } from './StatusBadge';
import { ArrowUpDown, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';

interface PNodeTableProps {
  nodes: PNode[];
  onNodeSelect: (node: PNode) => void;
}

type SortField = 'id' | 'status' | 'uptime' | 'storage' | 'latency' | 'version';
type SortDirection = 'asc' | 'desc';

export function PNodeTable({ nodes, onNodeSelect }: PNodeTableProps) {
  const [sortField, setSortField] = useState<SortField>('uptime');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const { toast } = useToast();

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedNodes = [...nodes].sort((a, b) => {
    let aVal: any, bVal: any;

    switch (sortField) {
      case 'id':
        aVal = a.id;
        bVal = b.id;
        break;
      case 'status':
        const statusOrder = { healthy: 3, degraded: 2, offline: 1 };
        aVal = statusOrder[a.status];
        bVal = statusOrder[b.status];
        break;
      case 'uptime':
        aVal = a.uptime;
        bVal = b.uptime;
        break;
      case 'storage':
        aVal = a.storageUsed + a.storageAvailable;
        bVal = b.storageUsed + b.storageAvailable;
        break;
      case 'latency':
        aVal = a.latency;
        bVal = b.latency;
        break;
      case 'version':
        aVal = a.version;
        bVal = b.version;
        break;
    }

    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied!',
      description: `${label} copied to clipboard`,
      duration: 2000,
    });
  };

  const SortButton = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => handleSort(field)}
      className="h-auto p-0 hover:bg-transparent hover:text-cyan font-sans font-semibold text-[#e8edf5]/60 uppercase tracking-wider text-xs"
    >
      {children}
      <ArrowUpDown className={cn(
        "ml-2 h-3 w-3",
        sortField === field && "text-cyan"
      )} />
    </Button>
  );

  return (
    <div className="glass-panel rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-cyan/20">
              <th className="text-left p-4">
                <SortButton field="id">Node ID</SortButton>
              </th>
              <th className="text-left p-4">
                <SortButton field="status">Status</SortButton>
              </th>
              <th className="text-left p-4">
                <SortButton field="uptime">Uptime</SortButton>
              </th>
              <th className="text-left p-4">
                <SortButton field="storage">Storage</SortButton>
              </th>
              <th className="text-left p-4">
                <SortButton field="latency">Latency</SortButton>
              </th>
              <th className="text-left p-4">
                <SortButton field="version">Version</SortButton>
              </th>
              <th className="text-left p-4">
                <span className="font-sans font-semibold text-[#e8edf5]/60 uppercase tracking-wider text-xs">
                  Location
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedNodes.map((node, index) => (
              <tr
                key={node.id}
                onClick={() => onNodeSelect(node)}
                className="border-b border-cyan/10 hover:bg-cyan/5 cursor-pointer transition-colors"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <code className="font-mono text-sm text-cyan">
                      {node.id}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(node.id, 'Node ID');
                      }}
                      className="h-6 w-6 p-0 hover:bg-cyan/20"
                    >
                      <Copy className="h-3 w-3 text-[#e8edf5]/40" />
                    </Button>
                  </div>
                </td>
                <td className="p-4">
                  <StatusBadge status={node.status} />
                </td>
                <td className="p-4">
                  <span className="font-display text-[#e8edf5]">
                    {node.uptime.toFixed(1)}%
                  </span>
                </td>
                <td className="p-4">
                  <div className="space-y-1">
                    <div className="font-mono text-sm text-[#e8edf5]">
                      {Math.round(node.storageUsed)}GB / {Math.round(node.storageAvailable)}GB
                    </div>
                    <div className="w-24 h-1.5 bg-space-darker rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan to-neon-green"
                        style={{
                          width: `${(node.storageUsed / node.storageAvailable) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={cn(
                    "font-mono text-sm",
                    node.latency < 50 ? "text-neon-green" :
                    node.latency < 150 ? "text-neon-amber" :
                    "text-neon-pink"
                  )}>
                    {node.latency.toFixed(0)}ms
                  </span>
                </td>
                <td className="p-4">
                  <code className="font-mono text-sm text-[#e8edf5]/80">
                    {node.version}
                  </code>
                </td>
                <td className="p-4">
                  <span className="font-sans text-sm text-[#e8edf5]/80">
                    {node.location.city}, {node.location.country}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
