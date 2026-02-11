export interface ItineraryDay {
  id: string;
  dayNumber: number;
  date: string;
  dayLabel: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  location: string;
  overnight: string;
  activities: Activity[];
  highlights: string[];
}

export interface Activity {
  time: string;
  title: string;
  description: string;
  icon: string;
}
