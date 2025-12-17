import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export interface FilterState {
  search: string;
  status: string;
  version: string;
  storageRange: string;
}

interface SearchBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  versions: string[];
}

export function SearchBar({ filters, onFilterChange, versions }: SearchBarProps) {
  const activeFilters = [
    filters.status !== 'all' && { key: 'status', label: `Status: ${filters.status}` },
    filters.version !== 'all' && { key: 'version', label: `Version: ${filters.version}` },
    filters.storageRange !== 'all' && { key: 'storageRange', label: `Storage: ${filters.storageRange}` },
  ].filter(Boolean) as { key: keyof FilterState; label: string }[];

  const removeFilter = (key: keyof FilterState) => {
    onFilterChange({ ...filters, [key]: 'all' });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#e8edf5]/40" />
          <Input
            placeholder="Search by pNode ID or address..."
            value={filters.search}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
            className="pl-10 bg-space-dark/60 border-cyan/20 text-[#e8edf5] placeholder:text-[#e8edf5]/40 font-mono text-sm focus:border-cyan/50"
          />
        </div>

        <div className="flex gap-2">
          <Select
            value={filters.status}
            onValueChange={(value) => onFilterChange({ ...filters, status: value })}
          >
            <SelectTrigger className="w-[140px] bg-space-dark/60 border-cyan/20 text-[#e8edf5] font-sans">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-space-dark border-cyan/20">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="healthy">Healthy</SelectItem>
              <SelectItem value="degraded">Degraded</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.version}
            onValueChange={(value) => onFilterChange({ ...filters, version: value })}
          >
            <SelectTrigger className="w-[140px] bg-space-dark/60 border-cyan/20 text-[#e8edf5] font-sans">
              <SelectValue placeholder="Version" />
            </SelectTrigger>
            <SelectContent className="bg-space-dark border-cyan/20">
              <SelectItem value="all">All Versions</SelectItem>
              {versions.map((v) => (
                <SelectItem key={v} value={v}>
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.storageRange}
            onValueChange={(value) => onFilterChange({ ...filters, storageRange: value })}
          >
            <SelectTrigger className="w-[160px] bg-space-dark/60 border-cyan/20 text-[#e8edf5] font-sans">
              <SelectValue placeholder="Storage" />
            </SelectTrigger>
            <SelectContent className="bg-space-dark border-cyan/20">
              <SelectItem value="all">All Storage</SelectItem>
              <SelectItem value="0-500">0-500 GB</SelectItem>
              <SelectItem value="500-1000">500-1000 GB</SelectItem>
              <SelectItem value="1000+">1000+ GB</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeFilters.map((filter) => (
            <Badge
              key={filter.key}
              variant="outline"
              className="bg-cyan/10 border-cyan/30 text-cyan font-sans"
            >
              {filter.label}
              <Button
                variant="ghost"
                size="sm"
                className="h-auto p-0 ml-2 hover:bg-transparent"
                onClick={() => removeFilter(filter.key)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
