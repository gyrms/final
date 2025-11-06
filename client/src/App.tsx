import { useState, useEffect } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LocationProvider } from "@/contexts/LocationContext";
import { SplashScreen } from "@/components/SplashScreen";
import { LandingPage } from "@/components/LandingPage";
import { InputForm, type FormData } from "@/components/InputForm";
import { LoadingScreen } from "@/components/LoadingScreen";
import { RecommendationPage } from "@/components/RecommendationPage";
import { BookingPage } from "@/components/BookingPage";
import { BookingFormPage, type PlaceInfo } from "@/components/BookingFormPage";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";

type Screen = "splash" | "landing" | "input" | "loading" | "results" | "booking" | "booking-form";

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [selectedPlace, setSelectedPlace] = useState<PlaceInfo | null>(null);
  const [previousScreen, setPreviousScreen] = useState<Screen | null>(null);

  useEffect(() => {
    const visited = sessionStorage.getItem("visited");
    if (visited) {
      setCurrentScreen("landing");
    }
  }, []);

  const handleSplashComplete = () => {
    sessionStorage.setItem("visited", "true");
    setCurrentScreen("landing");
  };

  const handleStart = () => {
    setCurrentScreen("input");
  };

  const handleFormSubmit = (data: FormData) => {
    console.log("Form data:", data);
    setCurrentScreen("loading");
    setTimeout(() => {
      setCurrentScreen("results");
    }, 10500); // 5단계 x 2초 + 여유 시간 = 10.5초
  };

  const handleBackToLanding = () => {
    setCurrentScreen("landing");
  };

  const handleBackToInput = () => {
    setCurrentScreen("input");
  };

  const handleBookingCheck = () => {
    setCurrentScreen("booking");
  };

  const handleBookingStart = (place: PlaceInfo) => {
    setSelectedPlace(place);
    setPreviousScreen(currentScreen);
    setCurrentScreen("booking-form");
  };

  const handleBookingComplete = () => {
    setCurrentScreen("booking");
  };

  const handleBackFromBookingForm = () => {
    if (previousScreen === "results") {
      setCurrentScreen("results");
    } else {
      setCurrentScreen("landing");
    }
  };

  const handleAdmin = () => {
    console.log("Admin clicked");
  };

  return (
    <ThemeProvider>
      <LocationProvider>
        <div className="flex flex-col min-h-screen">
        {currentScreen === "splash" && (
          <SplashScreen onComplete={handleSplashComplete} />
        )}
        {currentScreen === "landing" && (
          <LandingPage
            onStart={handleStart}
            onBookingCheck={handleBookingCheck}
            onBookingStart={handleBookingStart}
            onAdmin={handleAdmin}
          />
        )}
        {currentScreen === "input" && (
          <InputForm 
            onSubmit={handleFormSubmit} 
            onBack={handleBackToLanding}
            onBookingCheck={handleBookingCheck}
          />
        )}
        {currentScreen === "loading" && <LoadingScreen />}
        {currentScreen === "results" && (
          <RecommendationPage 
            onBack={handleBackToInput}
            onHome={handleBackToLanding}
            onBookingCheck={handleBookingCheck}
            onBookingStart={handleBookingStart}
          />
        )}
        {currentScreen === "booking" && (
          <BookingPage 
            onBack={handleBackToLanding}
            onStart={handleStart}
          />
        )}
        {currentScreen === "booking-form" && selectedPlace && (
          <BookingFormPage
            place={selectedPlace}
            onBack={handleBackFromBookingForm}
            onComplete={handleBookingComplete}
          />
        )}
        {currentScreen !== "splash" && currentScreen !== "loading" && <Footer />}
        </div>
        <Toaster />
      </LocationProvider>
    </ThemeProvider>
  );
}

export default App;
