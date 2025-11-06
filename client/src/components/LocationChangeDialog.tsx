import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLocation } from '@/contexts/LocationContext';

interface LocationChangeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const locations = {
  '경기 성남시': { lat: 37.4052554, lng: 127.0866794 },
  '서울 강남구': { lat: 37.5172, lng: 127.0473 },
  '서울 종로구': { lat: 37.5735, lng: 126.9788 },
  '부산 해운대구': { lat: 35.1631, lng: 129.1640 },
  '대구 중구': { lat: 35.8714, lng: 128.6014 },
  '인천 연수구': { lat: 37.4138, lng: 126.6378 },
  '광주 서구': { lat: 35.1520, lng: 126.8895 },
  '대전 유성구': { lat: 36.3504, lng: 127.3845 },
  '울산 남구': { lat: 35.5384, lng: 129.3114 },
  '세종시': { lat: 36.4800, lng: 127.2890 }
};

export function LocationChangeDialog({ open, onOpenChange }: LocationChangeDialogProps) {
  const { latitude, longitude, updateLocation } = useLocation();
  const [selectedLocation, setSelectedLocation] = useState('');
  const [newLat, setNewLat] = useState('');
  const [newLng, setNewLng] = useState('');

  useEffect(() => {
    console.log('LocationChangeDialog open:', open);
    if (open) {
      setNewLat(latitude.toString());
      setNewLng(longitude.toString());
      setSelectedLocation('');
    }
  }, [open, latitude, longitude]);

  const handleLocationSelect = (locationName: string) => {
    const location = locations[locationName as keyof typeof locations];
    if (location) {
      setNewLat(location.lat.toString());
      setNewLng(location.lng.toString());
      setSelectedLocation(locationName);
    }
  };

  const handleSave = () => {
    alert('저장 버튼 클릭됨!');
    const lat = parseFloat(newLat);
    const lng = parseFloat(newLng);
    
    if (!isNaN(lat) && !isNaN(lng)) {
      updateLocation(lat, lng);
      alert(`선택된 지역: ${selectedLocation}\n좌표: 위도 ${lat}, 경도 ${lng}`);
      onOpenChange(false);
    } else {
      alert('좌표 값이 잘못되었습니다');
    }
  };

  console.log('LocationChangeDialog render:', { open, latitude, longitude });
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>내 위치 변경</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <Label htmlFor="location-select">위치 선택</Label>
            <Select value={selectedLocation} onValueChange={handleLocationSelect}>
              <SelectTrigger>
                <SelectValue placeholder="지역을 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(locations).map((locationName) => (
                  <SelectItem key={locationName} value={locationName}>
                    {locationName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="latitude">위도</Label>
            <Input
              id="latitude"
              value={newLat}
              onChange={(e) => setNewLat(e.target.value)}
              placeholder="37.4052554"
            />
          </div>
          <div>
            <Label htmlFor="longitude">경도</Label>
            <Input
              id="longitude"
              value={newLng}
              onChange={(e) => setNewLng(e.target.value)}
              placeholder="127.0866794"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            취소
          </Button>
          <Button onClick={() => {
            alert('버튼 클릭!');
            handleSave();
          }}>
            저장
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}