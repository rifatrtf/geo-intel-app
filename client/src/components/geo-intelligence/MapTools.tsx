import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Ruler, Circle, X } from 'lucide-react';

interface MapToolsProps {
  onDistanceCalculate?: (distance: number) => void;
  onRadiusSearch?: (radius: number) => void;
}

export default function MapTools({ onDistanceCalculate, onRadiusSearch }: MapToolsProps) {
  const [activeMode, setActiveMode] = useState<'distance' | 'radius' | null>(null);
  const [radius, setRadius] = useState('');
  const [distance, setDistance] = useState('');

  const handleDistanceCalculate = () => {
    if (distance && onDistanceCalculate) {
      onDistanceCalculate(parseFloat(distance));
      setDistance('');
    }
  };

  const handleRadiusSearch = () => {
    if (radius && onRadiusSearch) {
      onRadiusSearch(parseFloat(radius));
      setRadius('');
    }
  };

  return (
    <div className="space-y-3">
      {/* Distance Calculator */}
      <Card className="p-4 bg-card/40 border-border/50 backdrop-blur-sm">
        <div className="space-y-3">
          <button
            onClick={() => setActiveMode(activeMode === 'distance' ? null : 'distance')}
            className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors text-left"
          >
            <Ruler className="w-5 h-5 text-accent" />
            <span className="font-semibold text-foreground">দূরত্ব ক্যালকুলেটর</span>
          </button>
          
          {activeMode === 'distance' && (
            <div className="space-y-2 pl-7 border-l-2 border-accent/30 pt-2">
              <Input
                type="number"
                placeholder="দূরত্ব (কিমি)"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                className="bg-muted/50 border-border/50"
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleDistanceCalculate}
                  size="sm"
                  className="flex-1 bg-accent hover:bg-accent/90"
                >
                  গণনা করুন
                </Button>
                <Button
                  onClick={() => setActiveMode(null)}
                  size="sm"
                  variant="outline"
                  className="border-border/50"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Radius Search */}
      <Card className="p-4 bg-card/40 border-border/50 backdrop-blur-sm">
        <div className="space-y-3">
          <button
            onClick={() => setActiveMode(activeMode === 'radius' ? null : 'radius')}
            className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors text-left"
          >
            <Circle className="w-5 h-5 text-secondary" />
            <span className="font-semibold text-foreground">ব্যাসার্ধ অনুসন্ধান</span>
          </button>

          {activeMode === 'radius' && (
            <div className="space-y-2 pl-7 border-l-2 border-secondary/30 pt-2">
              <Input
                type="number"
                placeholder="ব্যাসার্ধ (মিটার)"
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                className="bg-muted/50 border-border/50"
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleRadiusSearch}
                  size="sm"
                  className="flex-1 bg-secondary hover:bg-secondary/90"
                >
                  অনুসন্ধান করুন
                </Button>
                <Button
                  onClick={() => setActiveMode(null)}
                  size="sm"
                  variant="outline"
                  className="border-border/50"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
