import { PNode, NetworkMetrics, ActivityEvent, NodeStatus } from '@/types/pnode';

const locations = [
  { lat: 37.7749, lng: -122.4194, city: 'San Francisco', country: 'USA' },
  { lat: 40.7128, lng: -74.0060, city: 'New York', country: 'USA' },
  { lat: 51.5074, lng: -0.1278, city: 'London', country: 'UK' },
  { lat: 48.8566, lng: 2.3522, city: 'Paris', country: 'France' },
  { lat: 35.6762, lng: 139.6503, city: 'Tokyo', country: 'Japan' },
  { lat: -33.8688, lng: 151.2093, city: 'Sydney', country: 'Australia' },
  { lat: 52.5200, lng: 13.4050, city: 'Berlin', country: 'Germany' },
  { lat: 1.3521, lng: 103.8198, city: 'Singapore', country: 'Singapore' },
  { lat: 55.7558, lng: 37.6173, city: 'Moscow', country: 'Russia' },
  { lat: -23.5505, lng: -46.6333, city: 'São Paulo', country: 'Brazil' },
];

const versions = ['v1.2.3', 'v1.2.2', 'v1.2.1', 'v1.1.9'];
const statuses: NodeStatus[] = ['healthy', 'degraded', 'offline'];

function generateNodeId(): string {
  return Array.from({ length: 8 }, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
}

function generateAddress(): string {
  return Array.from({ length: 4 }, () => 
    Math.floor(Math.random() * 256)
  ).join('.') + ':' + (8000 + Math.floor(Math.random() * 1000));
}

export function generateMockNodes(count: number = 50): PNode[] {
  return Array.from({ length: count }, (_, i) => {
    const status = statuses[Math.floor(Math.random() * 10) < 8 ? 0 : Math.floor(Math.random() * 3)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    
    return {
      id: generateNodeId(),
      address: generateAddress(),
      status,
      uptime: status === 'offline' ? 0 : 85 + Math.random() * 15,
      storageUsed: Math.random() * 500,
      storageAvailable: 500 + Math.random() * 1500,
      latency: status === 'offline' ? 999 : 10 + Math.random() * 200,
      version: versions[Math.floor(Math.random() * versions.length)],
      location: {
        ...location,
        lat: location.lat + (Math.random() - 0.5) * 2,
        lng: location.lng + (Math.random() - 0.5) * 2,
      },
      peerConnections: status === 'offline' ? 0 : Math.floor(Math.random() * 50) + 10,
      lastSeen: new Date(Date.now() - Math.random() * 3600000),
      joinedAt: new Date(Date.now() - Math.random() * 86400000 * 30),
    };
  });
}

export function generateNetworkMetrics(nodes: PNode[]): NetworkMetrics {
  const activeNodes = nodes.filter(n => n.status !== 'offline').length;
  const totalStorage = nodes.reduce((sum, n) => sum + n.storageUsed + n.storageAvailable, 0) / 1000;
  const usedStorage = nodes.reduce((sum, n) => sum + n.storageUsed, 0) / 1000;
  const avgUptime = nodes.reduce((sum, n) => sum + n.uptime, 0) / nodes.length;
  
  return {
    totalNodes: nodes.length,
    activeNodes,
    healthScore: Math.round(avgUptime),
    totalStorage: Math.round(totalStorage * 10) / 10,
    usedStorage: Math.round(usedStorage * 10) / 10,
    gossipActivity: Math.floor(Math.random() * 500) + 100,
  };
}

export function generateActivityEvents(nodes: PNode[], count: number = 20): ActivityEvent[] {
  const eventTypes: ActivityEvent['type'][] = ['join', 'leave', 'version_update', 'storage_change'];
  
  return Array.from({ length: count }, (_, i) => {
    const node = nodes[Math.floor(Math.random() * nodes.length)];
    const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    
    let details = '';
    switch (type) {
      case 'join':
        details = `Node joined from ${node.location.city}`;
        break;
      case 'leave':
        details = `Node disconnected`;
        break;
      case 'version_update':
        details = `Updated to ${node.version}`;
        break;
      case 'storage_change':
        details = `Storage: ${Math.round(node.storageUsed)}GB / ${Math.round(node.storageAvailable)}GB`;
        break;
    }
    
    return {
      id: `evt-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      nodeId: node.id,
      timestamp: new Date(Date.now() - i * 5000),
      details,
    };
  });
}
