import { createContext, useContext, useState, ReactNode } from 'react';

interface LocationContextType {
  latitude: number;
  longitude: number;
  updateLocation: (lat: number, lng: number) => void;
  stamina: number;
  activityLevel: string;
  mood: string;
  region: string;
  categories: string[];
  keywords: string[];
  weather: string;
  updateStamina: (stamina: number) => void;
  updateActivityLevel: (level: string) => void;
  updateMood: (mood: string) => void;
  updateRegion: (region: string) => void;
  updateCategories: (categories: string[]) => void;
  updateKeywords: (keywords: string[]) => void;
  updateWeather: (weather: string) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [latitude, setLatitude] = useState(33.4998066);
  const [longitude, setLongitude] = useState(126.531359);
  const [stamina, setStamina] = useState(50);
  const [activityLevel, setActivityLevel] = useState('');
  const [mood, setMood] = useState('');
  const [region, setRegion] = useState('제주');
  const [categories, setCategories] = useState<string[]>([]);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [weather, setWeather] = useState('');

  const updateLocation = (lat: number, lng: number) => {
    console.log('전역변수 업데이트:', { 이전: { latitude, longitude }, 새로운: { lat, lng } });
    setLatitude(lat);
    setLongitude(lng);
  };

  const updateStamina = (newStamina: number) => setStamina(newStamina);
  const updateActivityLevel = (level: string) => setActivityLevel(level);
  const updateMood = (newMood: string) => setMood(newMood);
  const updateRegion = (newRegion: string) => setRegion(newRegion);
  const updateCategories = (newCategories: string[]) => setCategories(newCategories);
  const updateKeywords = (newKeywords: string[]) => setKeywords(newKeywords);
  const updateWeather = (newWeather: string) => setWeather(newWeather);

  return (
    <LocationContext.Provider value={{ 
      latitude, longitude, updateLocation,
      stamina, activityLevel, mood, region, categories, keywords, weather,
      updateStamina, updateActivityLevel, updateMood, updateRegion, updateCategories, updateKeywords, updateWeather
    }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within LocationProvider');
  }
  return context;
}