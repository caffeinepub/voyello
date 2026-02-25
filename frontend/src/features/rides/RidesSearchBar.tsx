import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

interface RidesSearchBarProps {
  onSearch: (query: { start: string; end: string }) => void;
}

export default function RidesSearchBar({ onSearch }: RidesSearchBarProps) {
  const [startLocation, setStartLocation] = useState('');
  const [endLocation, setEndLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ start: startLocation, end: endLocation });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">
      <Input
        placeholder="From (e.g., San Francisco)"
        value={startLocation}
        onChange={(e) => setStartLocation(e.target.value)}
        className="flex-1"
      />
      <Input
        placeholder="To (e.g., Los Angeles)"
        value={endLocation}
        onChange={(e) => setEndLocation(e.target.value)}
        className="flex-1"
      />
      <Button type="submit" className="gap-2">
        <Search className="h-4 w-4" />
        Search
      </Button>
    </form>
  );
}
