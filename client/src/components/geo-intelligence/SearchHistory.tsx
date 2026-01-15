import { Card } from '@/components/ui/card';
import { History, Trash2, TrendingUp, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SearchEntry {
  radio: string;
  mnc: string;
  cells: Array<{ lac: number; cid: number }>;
  timestamp?: number;
}

interface SearchHistoryProps {
  history: SearchEntry[];
  onHistoryClick: (entry: SearchEntry) => void;
}

const operatorNames: Record<string, string> = {
  '01': 'Grameenphone',
  '02': 'Robi',
  '03': 'Banglalink',
  '04': 'TeleTalk',
};

const operatorColors: Record<string, { bg: string; border: string; text: string }> = {
  '01': { bg: 'from-red-500/20 to-red-600/10', border: 'border-red-500/30', text: 'text-red-400' },
  '02': { bg: 'from-green-500/20 to-green-600/10', border: 'border-green-500/30', text: 'text-green-400' },
  '03': { bg: 'from-orange-500/20 to-orange-600/10', border: 'border-orange-500/30', text: 'text-orange-400' },
  '04': { bg: 'from-blue-500/20 to-blue-600/10', border: 'border-blue-500/30', text: 'text-blue-400' },
};

export default function SearchHistory({ history, onHistoryClick }: SearchHistoryProps) {
  const handleClearHistory = () => {
    if (confirm('আপনি কি সম্পূর্ণ হিস্ট্রি মুছে ফেলতে চান?')) {
      localStorage.removeItem('geoHistory');
      window.location.reload();
    }
  };

  return (
    <Card className="shadow-2xl border-border/50 backdrop-blur-sm bg-card/40 p-6 sticky top-[420px]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-secondary/20 rounded-xl backdrop-blur-sm border border-secondary/30">
            <History className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">সার্চ হিস্ট্রি</h3>
            <p className="text-xs text-muted-foreground mt-1">{history.length} সার্চ</p>
          </div>
        </div>
        {history.length > 0 && (
          <Button
            onClick={handleClearHistory}
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-12">
          <div className="p-4 bg-muted/30 rounded-xl w-fit mx-auto mb-4 backdrop-blur-sm border border-border/30">
            <TrendingUp className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-sm font-medium">কোন হিস্ট্রি নেই</p>
          <p className="text-muted-foreground text-xs mt-2">প্রথম অনুসন্ধান করুন এবং এটি এখানে দেখা যাবে</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
          {history.map((item, index) => {
            const operatorName = operatorNames[item.mnc] || 'অজানা';
            const colors = operatorColors[item.mnc] || operatorColors['01'];
            
            return (
              <button
                key={index}
                onClick={() => onHistoryClick(item)}
                className="w-full p-4 bg-muted/20 hover:bg-muted/40 rounded-xl text-left transition-all duration-300 group border border-border/30 hover:border-accent/50 backdrop-blur-sm"
              >
                <div className="flex items-start gap-3">
                  {/* Operator Badge */}
                  <div className={`bg-gradient-to-br ${colors.bg} border ${colors.border} rounded-lg p-2 flex-shrink-0 backdrop-blur-sm`}>
                    <span className={`text-xs font-bold ${colors.text}`}>
                      {item.mnc}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                      {operatorName}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 font-mono space-y-1">
                      <div>{item.radio.toUpperCase()} • LAC: {item.cells[0].lac}</div>
                      <div>CID: {item.cells[0].cid}</div>
                    </div>
                    {item.timestamp && (
                      <div className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border/20 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(item.timestamp).toLocaleDateString('bn-BD', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    )}
                  </div>

                  {/* Arrow indicator */}
                  <div className="text-muted-foreground group-hover:text-accent transition-colors duration-300 flex-shrink-0 mt-1 text-lg">
                    →
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(165, 142, 251, 0.2);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(165, 142, 251, 0.4);
        }
      `}</style>
    </Card>
  );
}
