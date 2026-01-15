import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { MapPin, Loader2 } from 'lucide-react';

interface ReverseGeocodingProps {
  onAddressFound?: (address: string, lat: number, lon: number) => void;
}

export default function ReverseGeocoding({ onAddressFound }: ReverseGeocodingProps) {
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ address: string; lat: number; lon: number } | null>(null);
  const [error, setError] = useState('');

  const handleReverseGeocode = async () => {
    if (!latitude || !longitude) {
      setError('অনুগ্রহ করে Latitude এবং Longitude উভয়ই প্রবেশ করুন');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
      );
      const data = await response.json();

      const address = data.address?.country || data.display_name || 'Address not found';
      setResult({ address, lat: parseFloat(latitude), lon: parseFloat(longitude) });

      if (onAddressFound) {
        onAddressFound(address, parseFloat(latitude), parseFloat(longitude));
      }
    } catch (err) {
      setError('ঠিকানা খুঁজে পেতে ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
      console.error('Reverse geocoding error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-4 bg-card/40 border-border/50 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-5 h-5 text-accent" />
        <h3 className="font-semibold text-foreground">বিপরীত জিওকোডিং</h3>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="Latitude"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            step="0.000001"
            className="bg-muted/50 border-border/50"
          />
          <Input
            type="number"
            placeholder="Longitude"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            step="0.000001"
            className="bg-muted/50 border-border/50"
          />
        </div>

        {error && (
          <div className="p-2 bg-destructive/10 border border-destructive/30 rounded text-destructive text-xs">
            {error}
          </div>
        )}

        {result && (
          <div className="p-3 bg-muted/50 rounded-lg border border-border/50">
            <p className="text-xs text-muted-foreground mb-1">ঠিকানা</p>
            <p className="text-sm font-medium text-foreground">{result.address}</p>
          </div>
        )}

        <Button
          onClick={handleReverseGeocode}
          disabled={loading}
          className="w-full bg-accent hover:bg-accent/90"
          size="sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              খুঁজছি...
            </>
          ) : (
            <>
              <MapPin className="w-4 h-4 mr-2" />
              ঠিকানা খুঁজুন
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
