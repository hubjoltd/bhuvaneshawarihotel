import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle } from "lucide-react";
import type { Room, Availability } from "@shared/schema";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: rooms, isLoading: roomsLoading, error: roomsError, refetch: refetchRooms } = useQuery<Room[]>({
    queryKey: ["/api/rooms"],
  });

  const { data: availability, isLoading: availabilityLoading, error: availabilityError, refetch: refetchAvailability } = useQuery<Availability[]>({
    queryKey: [`/api/availability?year=${currentDate.getFullYear()}&month=${currentDate.getMonth()}`],
  });

  const categories = [
    { id: "all", name: "All Rooms" },
    { id: "deluxe", name: "Deluxe" },
    { id: "standard", name: "Standard" },
    { id: "suite", name: "Suite" },
    { id: "family", name: "Family" },
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const isDateAvailable = (date: number) => {
    const dateStr = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      date
    ).toISOString().split('T')[0];

    const filteredRooms = rooms?.filter(
      room => selectedCategory === "all" || room.category === selectedCategory
    ) || [];

    const availableRooms = filteredRooms.filter(room => {
      const roomAvailability = availability?.find(
        a => a.roomId === room.id && a.date === dateStr
      );
      return roomAvailability?.available !== false;
    });

    return {
      available: availableRooms.length > 0,
      total: filteredRooms.length,
      availableCount: availableRooms.length,
    };
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);
  const today = new Date();
  const isCurrentMonth = 
    today.getMonth() === currentDate.getMonth() &&
    today.getFullYear() === currentDate.getFullYear();

  if (roomsLoading || availabilityLoading) {
    return (
      <div className="min-h-screen pb-20 px-4 py-6">
        <Skeleton className="h-8 w-48 mb-6" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (roomsError || availabilityError) {
    return (
      <div className="min-h-screen pb-20">
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground mb-1" data-testid="text-calendar-heading">
            Availability Calendar
          </h1>
        </div>
        <div className="flex flex-col items-center justify-center px-4 py-12">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center">
              <XCircle className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Unable to Load Calendar</h2>
            <p className="text-muted-foreground mb-6">
              We couldn't fetch the availability information. Please check your internet connection and try again.
            </p>
            <Button 
              onClick={() => {
                refetchRooms();
                refetchAvailability();
              }}
              data-testid="button-retry-calendar"
            >
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <h1 className="text-2xl font-bold text-foreground mb-1" data-testid="text-calendar-heading">
          Availability Calendar
        </h1>
        <p className="text-sm text-muted-foreground" data-testid="text-calendar-subtitle">
          Check room availability by date
        </p>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {categories.map((cat) => (
            <Badge
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              className="cursor-pointer whitespace-nowrap hover-elevate active-elevate-2"
              onClick={() => setSelectedCategory(cat.id)}
              data-testid={`filter-${cat.id}`}
            >
              {cat.name}
            </Badge>
          ))}
        </div>

        {/* Calendar Card */}
        <Card className="overflow-hidden">
          {/* Month Navigation */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
            <Button
              size="icon"
              variant="ghost"
              onClick={previousMonth}
              data-testid="button-prev-month"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <h2 className="text-lg font-semibold text-foreground">
              {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            
            <Button
              size="icon"
              variant="ghost"
              onClick={nextMonth}
              data-testid="button-next-month"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="p-4">
            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-muted-foreground py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Date Cells */}
            <div className="grid grid-cols-7 gap-1">
              {/* Empty cells for days before month starts */}
              {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}

              {/* Date cells */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const date = i + 1;
                const isPast = isCurrentMonth && date < today.getDate();
                const isToday = isCurrentMonth && date === today.getDate();
                const { available, availableCount, total } = isDateAvailable(date);

                return (
                  <div
                    key={date}
                    data-testid={`date-${date}`}
                    className={`
                      aspect-square flex flex-col items-center justify-center p-1 rounded-lg
                      ${isPast ? "opacity-40" : ""}
                      ${isToday ? "ring-2 ring-primary" : ""}
                      ${!isPast && available ? "bg-primary/10" : ""}
                      ${!isPast && !available ? "bg-muted" : ""}
                    `}
                  >
                    <span className={`text-sm font-medium ${
                      isToday ? "text-primary" : "text-foreground"
                    }`}>
                      {date}
                    </span>
                    {!isPast && (
                      <div className="flex items-center gap-0.5 mt-0.5">
                        {available ? (
                          <CheckCircle2 className="w-3 h-3 text-primary" />
                        ) : (
                          <XCircle className="w-3 h-3 text-muted-foreground" />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Legend */}
        <Card className="p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3">Legend</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm text-foreground">Rooms Available</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded bg-muted flex items-center justify-center">
                <XCircle className="w-4 h-4 text-muted-foreground" />
              </div>
              <span className="text-sm text-foreground">Fully Booked</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded ring-2 ring-primary" />
              <span className="text-sm text-foreground">Today</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
