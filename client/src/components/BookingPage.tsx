import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Clock, Users, MapPin, CreditCard, Home, Sun, CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import coffeeImg from '@assets/generated_images/Modern_coffee_shop_interior_fe3a3e26.png';
import sportsImg from '@assets/generated_images/Indoor_leisure_sports_center_0302f49b.png';
import tourismImg from '@assets/generated_images/Korean_tourism_landmark_c83f4d59.png';

export interface Booking {
  id: string;
  placeId: number;
  placeName: string;
  placeCategory: string;
  placeImage: string;
  isIndoor: boolean;
  bookingDate: string;
  bookingTime: string;
  guests: number;
  totalAmount: number;
  status: "confirmed" | "pending" | "cancelled";
  createdAt: string;
  keywords?: string[];
}

const mockBookings: Booking[] = [
  {
    id: "BK-2025-001",
    placeId: 1,
    placeName: "모던 커피 라운지",
    placeCategory: "카페",
    placeImage: coffeeImg,
    isIndoor: true,
    bookingDate: "2025-01-15",
    bookingTime: "14:00",
    guests: 2,
    totalAmount: 45000,
    status: "confirmed",
    createdAt: "2025-01-10",
    keywords: ["조용한", "WiFi", "작업하기좋은"],
  },
  {
    id: "BK-2025-002",
    placeId: 2,
    placeName: "서울 스포츠 클럽",
    placeCategory: "레저",
    placeImage: sportsImg,
    isIndoor: true,
    bookingDate: "2025-01-20",
    bookingTime: "10:00",
    guests: 1,
    totalAmount: 80000,
    status: "confirmed",
    createdAt: "2025-01-12",
    keywords: ["액티브", "헬스", "수영장"],
  },
  {
    id: "BK-2025-003",
    placeId: 3,
    placeName: "전통 궁궐 정원",
    placeCategory: "관광지",
    placeImage: tourismImg,
    isIndoor: false,
    bookingDate: "2025-01-18",
    bookingTime: "11:00",
    guests: 4,
    totalAmount: 20000,
    status: "pending",
    createdAt: "2025-01-14",
    keywords: ["역사", "산책", "사진"],
  },
];

interface BookingPageProps {
  onBack: () => void;
}

export function BookingPage({ onBack }: BookingPageProps) {
  const [bookings] = useState<Booking[]>(mockBookings);
  const [cancelBooking, setCancelBooking] = useState<Booking | null>(null);

  const handleCancelConfirm = () => {
    setCancelBooking(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      weekday: 'short'
    });
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount) + '원';
  };

  const getStatusBadge = (status: Booking["status"]) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-green-500 text-white">예약확정</Badge>;
      case "pending":
        return <Badge variant="secondary">예약대기</Badge>;
      case "cancelled":
        return <Badge variant="outline">예약취소</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border sticky top-0 bg-background z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={onBack}
            data-testid="button-back-to-home"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            홈으로
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            예약 확인
          </h2>
          <p className="text-muted-foreground">
            총 {bookings.length}건의 예약이 있습니다
          </p>
        </div>

        {bookings.length === 0 ? (
          <Card className="p-12 text-center">
            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              예약 내역이 없습니다
            </h3>
            <p className="text-muted-foreground mb-6">
              장소를 예약하고 멋진 경험을 시작해보세요!
            </p>
            <Button onClick={onBack}>
              장소 찾아보기
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <Card key={booking.id} className="overflow-hidden" data-testid={`booking-card-${booking.id}`}>
                <div className="flex flex-col md:flex-row gap-6 p-6">
                  <div className="relative w-full md:w-64 h-48 md:h-auto flex-shrink-0">
                    <img
                      src={booking.placeImage}
                      alt={booking.placeName}
                      className="w-full h-full object-cover rounded-md"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/90 backdrop-blur-sm rounded-full p-2">
                      {booking.isIndoor ? (
                        <Home className="w-4 h-4 text-foreground" />
                      ) : (
                        <Sun className="w-4 h-4 text-foreground" />
                      )}
                    </div>
                    <Badge
                      className="absolute top-3 right-3 bg-primary text-primary-foreground"
                    >
                      {booking.placeCategory}
                    </Badge>
                    {booking.keywords && booking.keywords.length > 0 && (
                      <div className="absolute bottom-3 right-3 flex flex-wrap gap-1 justify-end max-w-[70%]">
                        {booking.keywords.slice(0, 2).map((keyword, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="text-xs bg-white/90 dark:bg-black/90 backdrop-blur-sm text-foreground"
                          >
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-1" data-testid={`text-place-name-${booking.id}`}>
                          {booking.placeName}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          예약번호: {booking.id}
                        </p>
                      </div>
                      {getStatusBadge(booking.status)}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 text-foreground">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">예약 날짜</p>
                          <p className="font-medium">{formatDate(booking.bookingDate)}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-foreground">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">예약 시간</p>
                          <p className="font-medium">{booking.bookingTime}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-foreground">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">인원</p>
                          <p className="font-medium">{booking.guests}명</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-foreground">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <CreditCard className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">결제 금액</p>
                          <p className="font-medium">{formatAmount(booking.totalAmount)}</p>
                        </div>
                      </div>
                    </div>

                    {booking.status === "confirmed" && (
                      <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950/20 rounded-md border border-green-200 dark:border-green-900">
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                        <p className="text-sm text-green-700 dark:text-green-300">
                          예약이 확정되었습니다. 즐거운 시간 되세요!
                        </p>
                      </div>
                    )}

                    <div className="flex gap-3 pt-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        data-testid={`button-view-details-${booking.id}`}
                      >
                        <MapPin className="w-4 h-4 mr-2" />
                        위치 보기
                      </Button>
                      {booking.status !== "cancelled" && (
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => setCancelBooking(booking)}
                          data-testid={`button-cancel-${booking.id}`}
                        >
                          예약 취소
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Dialog open={!!cancelBooking} onOpenChange={() => setCancelBooking(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>예약을 취소하시겠습니까?</DialogTitle>
            <DialogDescription>
              {cancelBooking?.placeName}의 예약을 취소합니다. 
              취소 정책에 따라 환불이 진행됩니다.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCancelBooking(null)}
            >
              돌아가기
            </Button>
            <Button
              variant="destructive"
              onClick={handleCancelConfirm}
              data-testid="button-confirm-cancel"
            >
              취소 확정
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
