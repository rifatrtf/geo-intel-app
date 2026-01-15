import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, FileText, Sheet, Share2 } from 'lucide-react';

interface LocationResult {
  lat: number;
  lon: number;
  address: string;
  accuracy: number;
}

interface ExportResultsProps {
  result: LocationResult | null;
  searchParams?: {
    radio: string;
    mnc: string;
    lac: number;
    cid: number;
  };
}

export default function ExportResults({ result, searchParams }: ExportResultsProps) {
  if (!result) return null;

  const exportAsCSV = () => {
    const headers = ['Field', 'Value'];
    const data = [
      ['Address', result.address],
      ['Latitude', result.lat.toString()],
      ['Longitude', result.lon.toString()],
      ['Accuracy (meters)', result.accuracy.toString()],
      ...(searchParams ? [
        ['Radio Type', searchParams.radio],
        ['Operator', searchParams.mnc],
        ['LAC', searchParams.lac.toString()],
        ['Cell ID', searchParams.cid.toString()],
      ] : []),
      ['Timestamp', new Date().toISOString()],
    ];

    let csv = headers.join(',') + '\n';
    data.forEach(row => {
      csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rtf-geo-result-${Date.now()}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const exportAsJSON = () => {
    const data = {
      location: {
        address: result.address,
        latitude: result.lat,
        longitude: result.lon,
        accuracy: result.accuracy,
      },
      ...(searchParams && { search: searchParams }),
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rtf-geo-result-${Date.now()}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const generateShareLink = () => {
    const params = new URLSearchParams({
      lat: result.lat.toString(),
      lon: result.lon.toString(),
      address: result.address,
      accuracy: result.accuracy.toString(),
    });
    const shareUrl = `${window.location.origin}?${params.toString()}`;
    
    navigator.clipboard.writeText(shareUrl);
    alert('শেয়ার লিঙ্ক কপি করা হয়েছে!');
  };

  return (
    <Card className="p-4 bg-card/40 border-border/50 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-4">
        <Download className="w-5 h-5 text-accent" />
        <h3 className="font-semibold text-foreground">ফলাফল রপ্তানি করুন</h3>
      </div>

      <div className="space-y-2">
        <Button
          onClick={exportAsCSV}
          variant="outline"
          className="w-full justify-start border-border/50 hover:bg-muted/50"
          size="sm"
        >
          <Sheet className="w-4 h-4 mr-2" />
          CSV হিসাবে ডাউনলোড করুন
        </Button>

        <Button
          onClick={exportAsJSON}
          variant="outline"
          className="w-full justify-start border-border/50 hover:bg-muted/50"
          size="sm"
        >
          <FileText className="w-4 h-4 mr-2" />
          JSON হিসাবে ডাউনলোড করুন
        </Button>

        <Button
          onClick={generateShareLink}
          variant="outline"
          className="w-full justify-start border-border/50 hover:bg-muted/50"
          size="sm"
        >
          <Share2 className="w-4 h-4 mr-2" />
          শেয়ার লিঙ্ক তৈরি করুন
        </Button>
      </div>
    </Card>
  );
}
