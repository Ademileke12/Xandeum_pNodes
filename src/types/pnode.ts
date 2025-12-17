export type NodeStatus = 'healthy' | 'degraded' | 'offline';

export interface PNode {
  id: string;
  address: string;
  status: NodeStatus;
  uptime: number; // percentage
  storageUsed: number; // in GB
  storageAvailable: number; // in GB
  latency: number; // in ms
  version: string;
  location: {
    lat: number;
    lng: number;
    city: string;
    country: string;
  };
  peerConnections: number;
  lastSeen: Date;
  joinedAt: Date;
}

export interface NetworkMetrics {
  totalNodes: number;
  activeNodes: number;
  healthScore: number; // 0-100
  totalStorage: number; // in TB
  usedStorage: number; // in TB
  gossipActivity: number; // messages per second
}

export interface ActivityEvent {
  id: string;
  type: 'join' | 'leave' | 'version_update' | 'storage_change';
  nodeId: string;
  timestamp: Date;
  details: string;
}

export interface UptimeDataPoint {
  timestamp: Date;
  uptime: number;
}
