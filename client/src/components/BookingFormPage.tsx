import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Header } from "./Header";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import {
  MapPin,
  Calendar as CalendarIcon,
  Clock,
  Users,
  DollarSign,
  CheckCircle2,
  Star,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export interface PlaceInfo {
  id: number;
  name: string;
  category: string;
  distance: number;
  rating: number;
  reviewCount: number;
  address: string;
  image: string;
  isIndoor: boolean;
  description: string;
  cost: string;
}

interface BookingFormPageProps {
  place: PlaceInfo;
  onBack: () => void;
  onComplete: () => void;
  fromResults?: boolean;
}

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
];

export function BookingFormPage({ place, onBack, onComplete }: BookingFormPageProps) {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>(new Date());
  const [time, setTime] = useState<string>("");
  const [guests, setGuests] = useState<string>("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requests, setRequests] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 현재 시간 기준으로 사용 가능한 시간대 필터링
  const getAvailableTimeSlots = () => {
    if (!date) return timeSlots;
    
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    
    if (!isToday) {
      return timeSlots;
    }
    
    const currentHour = today.getHours();
    const currentMinute = today.getMinutes();
    
    return timeSlots.filter((slot) => {
      const [slotHour, slotMinute] = slot.split(":").map(Number);
      
      if (slotHour > currentHour) {
        return true;
      }
      if (slotHour === currentHour && slotMinute > currentMinute) {
        return true;
      }
      return false;
    });
  };

  const availableTimeSlots = getAvailableTimeSlots();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date || !time || !name || !phone) {
      toast({
        title: "입력 오류",
        description: "필수 항목을 모두 입력해주세요.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // 예약 처리 시뮬레이션
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "예약 완료!",
      description: `${place.name} 예약이 완료되었습니다.`,
    });
    
    setIsSubmitting(false);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onHome={onBack} onBookingCheck={() => {}} />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4"
            data-testid="button-back"
          >
            ← 돌아가기
          </Button>
          <h2 className="text-3xl font-bold text-foreground mb-2">
            예약하기
          </h2>
          <p className="text-muted-foreground">
            정보를 입력하고 예약을 완료하세요
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* 왼쪽: 장소 정보 */}
          <div className="md:col-span-1">
            <Card className="sticky top-4">
              <div className="relative h-48 overflow-hidden rounded-t-lg">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                  {place.category}
                </Badge>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {place.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-foreground">{place.rating}</span>
                    <span className="text-sm text-muted-foreground">
                      ({place.reviewCount})
                    </span>
                  </div>
                  <Badge variant="secondary">
                    {place.isIndoor ? "실내" : "실외"}
                  </Badge>
                </div>

                <div className="space-y-3 pt-4 border-t">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="text-muted-foreground">{place.address}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        도보 약 {Math.round(place.distance * 12)}분
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <DollarSign className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">{place.cost}</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* 오른쪽: 예약 폼 */}
          <div className="md:col-span-2">
            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 날짜 및 시간 */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                    날짜 및 시간
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">예약 날짜 *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !date && "text-muted-foreground"
                            )}
                            data-testid="button-date-picker"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP", { locale: ko }) : "날짜 선택"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={(newDate) => {
                              if (newDate) setDate(newDate);
                            }}
                            defaultMonth={new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time">예약 시간 *</Label>
                      <Select 
                        value={time} 
                        onValueChange={setTime}
                        disabled={!date}
                      >
                        <SelectTrigger data-testid="select-time">
                          <SelectValue placeholder={date ? "시간 선택" : "먼저 날짜를 선택하세요"} />
                        </SelectTrigger>
                        <SelectContent>
                          {availableTimeSlots.length > 0 ? (
                            availableTimeSlots.map((slot) => (
                              <SelectItem key={slot} value={slot}>
                                {slot}
                              </SelectItem>
                            ))
                          ) : (
                            <div className="p-2 text-sm text-muted-foreground text-center">
                              오늘은 예약 가능한 시간이 없습니다
                            </div>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* 인원 */}
                <div className="space-y-2">
                  <Label htmlFor="guests" className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    인원 수 *
                  </Label>
                  <Select value={guests} onValueChange={setGuests}>
                    <SelectTrigger data-testid="select-guests">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num}명
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    예약자 정보
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">이름 *</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="예약자 이름"
                        data-testid="input-name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">연락처 *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="010-0000-0000"
                        data-testid="input-phone"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">이메일</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@email.com"
                        data-testid="input-email"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requests">추가 요청사항</Label>
                  <Textarea
                    id="requests"
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    placeholder="특별한 요청사항이 있으시면 입력해주세요"
                    rows={4}
                    data-testid="textarea-requests"
                  />
                </div>

                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium text-foreground mb-1">예약 안내</p>
                      <ul className="space-y-1 list-disc list-inside">
                        <li>예약 확정 후 연락처로 확인 메시지가 전송됩니다</li>
                        <li>예약 취소는 방문일 1일 전까지 가능합니다</li>
                        <li>예약 변경은 고객센터를 통해 문의해주세요</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onBack}
                    className="flex-1"
                    data-testid="button-cancel"
                  >
                    취소
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isSubmitting}
                    data-testid="button-submit"
                  >
                    {isSubmitting ? (
                      "예약 중..."
                    ) : (
                      <>
                        예약 완료
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
