import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Cloud, Clock, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

interface CurrentSituationProps {
  location?: string;
  weather?: string;
  onRefresh?: () => void;
}

export function CurrentSituation({ 
  location = "서울시 강남구",
  weather = "맑음",
  onRefresh 
}: CurrentSituationProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ko-KR', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  return (
    <Card className="p-4" data-testid="current-situation">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">현재 상황</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onRefresh}
          data-testid="button-refresh-location"
        >
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-foreground">{location}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Cloud className="w-4 h-4 text-primary" />
          <span className="text-foreground">{weather}, 18°C</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Clock className="w-4 h-4 text-primary" />
          <span className="text-foreground">{formatTime(time)}</span>
        </div>
      </div>
    </Card>
  );
}
