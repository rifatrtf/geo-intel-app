"use client"

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, MapPin, Printer, ExternalLink, Navigation2, TowerControl, Copy, Check, Zap, Trash2, Info } from 'lucide-react';
import GeoHeader from './GeoHeader';
import MapComponent from './MapComponent';
import SearchHistory from './SearchHistory';
import ExportResults from './ExportResults';
import ReverseGeocoding from './ReverseGeocoding';
import MapTools from './MapTools';

const API_URL = 'https://us1.unwiredlabs.com/v2/process';
const API_TOKEN = 'pk.ddd09549f4a115d9860f0cb22cb9cd6e';
const HISTORY_KEY = 'geoHistory';
const MAX_HISTORY = 10;

interface LocationResult {
  lat: number;
  lon: number;
  address: string;
  accuracy: number;
}

interface SearchEntry {
  radio: string;
  mnc: string;
  cells: Array<{ lac: number; cid: number }>;
  timestamp?: number;
}

const operatorNames: Record<string, string> = {
  '01': 'Grameenphone',
  '02': 'Robi',
  '03': 'Banglalink',
  '04': 'TeleTalk',
};

export default function GeoHome() {
  const [radio, setRadio] = useState('gsm');
  const [mnc, setMnc] = useState('01');
  const [lac, setLac] = useState('');
  const [cid, setCid] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LocationResult | null>(null);
  const [history, setHistory] = useState<SearchEntry[]>([]);
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const stored = localStorage.getItem(HISTORY_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  };

  const saveHistory = (entry: SearchEntry) => {
    const newHistory = [
      { ...entry, timestamp: Date.now() },
      ...history.filter(h => 
        !(h.cells[0].lac === entry.cells[0].lac && h.cells[0].cid === entry.cells[0].cid)
      )
    ].slice(0, MAX_HISTORY);
    
    setHistory(newHistory);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  };

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!lac || !cid) {
      setError('অনুগ্রহ করে LAC এবং CID উভয়ই প্রবেশ করুন');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    const searchData = {
      token: API_TOKEN,
      radio: radio,
      mcc: 470,
      mnc: parseInt(mnc),
      cells: [{
        lac: parseInt(lac),
        cid: parseInt(cid)
      }],
      address: 1
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        body: JSON.stringify(searchData),
      });
      const data = await response.json();

      if (data.status === 'ok') {
        const newResult = {
          lat: data.lat,
          lon: data.lon,
          address: data.address,
          accuracy: data.accuracy
        };
        setResult(newResult);
        saveHistory({ radio, mnc, cells: [{ lac: parseInt(lac), cid: parseInt(cid) }] });
      } else {
        setError(data.message || 'লোকেশন খুঁজে পাওয়া যায়নি');
      }
    } catch (err) {
      setError('সার্ভারের সাথে সংযোগ করতে ব্যর্থ হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  const handleHistoryClick = (entry: SearchEntry) => {
    setRadio(entry.radio);
    setMnc(entry.mnc);
    setLac(entry.cells[0].lac.toString());
    setCid(entry.cells[0].cid.toString());
    // Trigger search automatically
    setTimeout(() => {
        const searchBtn = document.getElementById('search-btn');
        if (searchBtn) searchBtn.click();
    }, 100);
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-12">
      <GeoHeader />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Controls */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="p-6 shadow-xl border-border/50 backdrop-blur-sm bg-card/40">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-accent/20 rounded-xl backdrop-blur-sm border border-accent/30">
                  <TowerControl className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl font-bold">সার্চ প্যানেল</h2>
              </div>

              <form onSubmit={handleSearch} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-muted-foreground ml-1">নেটওয়ার্ক টাইপ</label>
                  <Select value={radio} onValueChange={setRadio}>
                    <SelectTrigger className="bg-muted/50 border-border/50 h-12 rounded-xl">
                      <SelectValue placeholder="Select Radio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gsm">GSM (2G)</SelectItem>
                      <SelectItem value="umts">UMTS (3G)</SelectItem>
                      <SelectItem value="lte">LTE (4G)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-muted-foreground ml-1">অপারেটর</label>
                  <Select value={mnc} onValueChange={setMnc}>
                    <SelectTrigger className="bg-muted/50 border-border/50 h-12 rounded-xl">
                      <SelectValue placeholder="Select Operator" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="01">Grameenphone</SelectItem>
                      <SelectItem value="02">Robi</SelectItem>
                      <SelectItem value="03">Banglalink</SelectItem>
                      <SelectItem value="04">TeleTalk</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-muted-foreground ml-1">LAC</label>
                    <Input
                      type="number"
                      placeholder="e.g. 40501"
                      value={lac}
                      onChange={(e) => setLac(e.target.value)}
                      className="bg-muted/50 border-border/50 h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-muted-foreground ml-1">Cell ID</label>
                    <Input
                      type="number"
                      placeholder="e.g. 12345"
                      value={cid}
                      onChange={(e) => setCid(e.target.value)}
                      className="bg-muted/50 border-border/50 h-12 rounded-xl"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive text-sm flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                    <Info className="w-4 h-4" />
                    {error}
                  </div>
                )}

                <Button
                  id="search-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 text-lg font-bold rounded-xl bg-gradient-to-r from-accent to-secondary hover:opacity-90 transition-all shadow-lg shadow-accent/20"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                      অনুসন্ধান করা হচ্ছে...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 mr-2" />
                      লোকেশন খুঁজুন
                    </>
                  )}
                </Button>
              </form>
            </Card>

            <SearchHistory history={history} onHistoryClick={handleHistoryClick} />
            
            <ReverseGeocoding onAddressFound={(addr, lt, ln) => {
                setResult({ address: addr, lat: lt, lon: ln, accuracy: 0 });
            }} />
            
            <MapTools />
          </div>

          {/* Right Column - Map & Results */}
          <div className="lg:col-span-8 space-y-6">
            <Card className="overflow-hidden shadow-2xl border-border/50 bg-card/40 backdrop-blur-sm h-[600px] relative group">
              <MapComponent result={result} />
              {!result && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/20 backdrop-blur-[2px] z-[1000] pointer-events-none">
                  <div className="p-6 bg-card/80 border border-border/50 rounded-3xl shadow-2xl text-center max-w-sm mx-4 animate-in zoom-in-95 duration-500">
                    <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-10 h-10 text-accent animate-bounce" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">ম্যাপ প্রস্তুত</h3>
                    <p className="text-muted-foreground">লোকেশন দেখতে বাম পাশের প্যানেলে LAC এবং Cell ID দিয়ে সার্চ করুন</p>
                  </div>
                </div>
              )}
            </Card>

            {result && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card className="p-6 shadow-xl border-border/50 bg-card/40 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-secondary/20 rounded-xl">
                        <Navigation2 className="w-6 h-6 text-secondary" />
                      </div>
                      <h3 className="text-xl font-bold">লোকেশন ডিটেইলস</h3>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => window.print()}
                        className="rounded-lg border-border/50 hover:bg-muted/50"
                      >
                        <Printer className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-muted/30 rounded-2xl border border-border/30 group hover:border-accent/30 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">ঠিকানা</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => copyToClipboard(result.address, 'address')}
                        >
                          {copiedField === 'address' ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                        </Button>
                      </div>
                      <p className="text-sm font-medium leading-relaxed">{result.address}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-muted/30 rounded-2xl border border-border/30">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-1">Latitude</span>
                        <p className="text-lg font-mono font-bold text-accent">{result.lat.toFixed(6)}</p>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-2xl border border-border/30">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-1">Longitude</span>
                        <p className="text-lg font-mono font-bold text-secondary">{result.lon.toFixed(6)}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <Button
                        onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${result.lat},${result.lon}`, '_blank')}
                        className="flex-1 bg-muted hover:bg-muted/80 text-foreground border border-border/50 rounded-xl h-12"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        গুগল ম্যাপ
                      </Button>
                      <Button
                        onClick={() => window.location.href = `geo:${result.lat},${result.lon}?q=${result.lat},${result.lon}`}
                        className="flex-1 bg-muted hover:bg-muted/80 text-foreground border border-border/50 rounded-xl h-12"
                      >
                        <Navigation2 className="w-4 h-4 mr-2" />
                        ডিরেকশন
                      </Button>
                    </div>
                  </div>
                </Card>

                <ExportResults result={result} searchParams={{ radio, mnc, lac: parseInt(lac), cid: parseInt(cid) }} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
