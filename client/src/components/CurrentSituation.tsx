import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { MapPin, Cloud, Clock } from "lucide-react";
import { useState, useEffect } from "react";

interface CurrentSituationProps {
  location?: string;
  weather?: string;
  onLocationChange?: (location: string) => void;
}

export function CurrentSituation({ 
  location = "서울시 강남구",
  weather = "맑음",
  onLocationChange
}: CurrentSituationProps) {
  const [time, setTime] = useState(new Date());
  const [isLocationDialogOpen, setIsLocationDialogOpen] = useState(false);
  const [tempLocation, setTempLocation] = useState(location);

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

  const handleLocationConfirm = () => {
    if (onLocationChange) {
      onLocationChange(tempLocation);
    }
    setIsLocationDialogOpen(false);
  };

  // 주요 도시 목록
  const majorCities = [
    "서울시 강남구",
    "서울시 종로구",
    "서울시 마포구",
    "부산시 해운대구",
    "인천시 연수구",
    "대전시 유성구",
    "대구시 중구",
    "광주시 동구",
    "제주시 제주도",
  ];

  return (
    <>
      <Card className="p-3 bg-sky-50 dark:bg-sky-950/20" data-testid="current-situation">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">{location}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLocationDialogOpen(true)}
              data-testid="button-change-location"
            >
              내 위치 변경
            </Button>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Cloud className="w-4 h-4 text-primary" />
              <span className="text-foreground">{weather}, 18°C</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-foreground">{formatTime(time)}</span>
            </div>
          </div>
        </div>
      </Card>

      <Dialog open={isLocationDialogOpen} onOpenChange={setIsLocationDialogOpen}>
        <DialogContent data-testid="dialog-location">
          <DialogHeader>
            <DialogTitle>위치 선택</DialogTitle>
            <DialogDescription>
              추천받을 지역을 선택해주세요
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-2">
              {majorCities.map((city) => (
                <Button
                  key={city}
                  variant={tempLocation === city ? "default" : "outline"}
                  className="justify-start"
                  onClick={() => setTempLocation(city)}
                  data-testid={`button-city-${city}`}
                >
                  {city}
                </Button>
              ))}
            </div>
            
            <div className="flex justify-end gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsLocationDialogOpen(false)}
                data-testid="button-cancel-location"
              >
                취소
              </Button>
              <Button
                onClick={handleLocationConfirm}
                data-testid="button-confirm-location"
              >
                확인
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
