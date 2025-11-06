import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { MapPin, Cloud, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "@/contexts/LocationContext";

interface LocationData {
  name: string;
  lat: number;
  lon: number;
}

interface WeatherData {
  main: string;
  temp: number;
}

interface CurrentSituationProps {
  location?: string;
  weather?: string;
  onLocationChange?: (location: string, lat?: number, lon?: number) => void;
}

export function CurrentSituation({ 
  location = "제주도 제주시",
  weather = "맑음",
  onLocationChange
}: CurrentSituationProps) {
  const [time, setTime] = useState(new Date());
  const [isLocationDialogOpen, setIsLocationDialogOpen] = useState(false);
  const [tempLocation, setTempLocation] = useState(location);
  const [currentLocation, setCurrentLocation] = useState(location);
  const [currentCoords, setCurrentCoords] = useState({ lat: 33.4996, lon: 126.5312 }); // 제주도 제주시 좌표
  const [weatherData, setWeatherData] = useState<WeatherData>({ main: "Clear", temp: 18 });
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 날씨 정보 가져오기
  const fetchWeather = async (lat: number, lon: number) => {
    setIsLoadingWeather(true);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=9dc04dc5513ec4e3b3a9a268673c7ce0&units=metric`
      );
      const data = await response.json();
      const weatherMain = data.weather[0].main;
      setWeatherData({
        main: weatherMain,
        temp: Math.round(data.main.temp)
      });
      updateWeather(weatherMain);
    } catch (error) {
      console.error('날씨 정보를 가져오는데 실패했습니다:', error);
    } finally {
      setIsLoadingWeather(false);
    }
  };

  // 날씨 한글 번역
  const translateWeather = (weatherMain: string): string => {
    const weatherTranslations: { [key: string]: string } = {
      'Clear': '맑음',
      'Clouds': '흐림',
      'Rain': '비',
      'Drizzle': '이슬비',
      'Thunderstorm': '뇌우',
      'Snow': '눈',
      'Mist': '안개',
      'Fog': '안개',
      'Haze': '실안개',
      'Dust': '먼지',
      'Sand': '모래바람',
      'Ash': '화산재',
      'Squall': '돌풍',
      'Tornado': '토네이도'
    };
    return weatherTranslations[weatherMain] || weatherMain;
  };

  // 컴포넌트 마운트 시 초기 날씨 정보 가져오기
  useEffect(() => {
    fetchWeather(currentCoords.lat, currentCoords.lon);
  }, [currentCoords]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ko-KR', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  const { updateRegion, updateWeather, updateLocation } = useLocation();

  const handleLocationConfirm = () => {
    const selectedCity = majorCities.find(city => city.name === tempLocation);
    if (selectedCity) {
      setCurrentLocation(tempLocation);
      setCurrentCoords({ lat: selectedCity.lat, lon: selectedCity.lon });
      
      // 지역 앞 2글자 추출 및 저장
      const regionPrefix = tempLocation.substring(0, 2);
      updateRegion(regionPrefix);
      
      // 전역변수 좌표 업데이트
      updateLocation(selectedCity.lat, selectedCity.lon);
      
      if (onLocationChange) {
        onLocationChange(tempLocation, selectedCity.lat, selectedCity.lon);
      }
    }
    setIsLocationDialogOpen(false);
  };

  // 주요 도시 목록 (lat, lon 좌표 포함)
  const majorCities: LocationData[] = [
    { name: "경기 성남시", lat: 37.4201, lon: 127.1262 },
    { name: "서울시 강남구", lat: 37.5172, lon: 127.0473 },
    { name: "서울시 종로구", lat: 37.5735, lon: 126.9788 },
    { name: "서울시 마포구", lat: 37.5663, lon: 126.9019 },
    { name: "부산시 해운대구", lat: 35.1631, lon: 129.1640 },
    { name: "인천시 연수구", lat: 37.4106, lon: 126.6784 },
    { name: "대전시 유성구", lat: 36.3504, lon: 127.2958 },
    { name: "대구시 중구", lat: 35.8714, lon: 128.6014 },
    { name: "광주시 동구", lat: 35.1468, lon: 126.9227 },
    { name: "제주도 제주시", lat: 33.4996, lon: 126.5312 },
  ];

  return (
    <>
      <Card className="p-3 bg-sky-50 dark:bg-sky-950/20" data-testid="current-situation">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">{currentLocation}</span>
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
              <span className="text-foreground">
                {isLoadingWeather ? '로딩중...' : `${translateWeather(weatherData.main)}, ${weatherData.temp}°C`}
              </span>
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
                  key={city.name}
                  variant={tempLocation === city.name ? "default" : "outline"}
                  className="justify-start"
                  onClick={() => setTempLocation(city.name)}
                  data-testid={`button-city-${city.name}`}
                  data-lat={city.lat}
                  data-lon={city.lon}
                >
                  {city.name}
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
