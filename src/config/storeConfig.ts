export interface DaySchedule {
  dayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  dayName: string;
  shortName: string;
  openHour: number; // 24-hour format, e.g. 8 for 8:00 AM
  openMinute: number;
  closeHour: number; // 24-hour format, e.g. 23 for 11:00 PM
  closeMinute: number;
  isClosed?: boolean;
}

export interface LandmarkDirection {
  id: string;
  from: string;
  distance: string;
  instruction: string;
}

export const STORE_CONFIG = {
  businessName: 'Saurabh Medical',
  tagline: 'Licensed Neighborhood Pharmacy',
  establishedYear: '1995',
  licenseNumber: 'DL-20B / 21B-MH-48219',
  phoneRaw: '+917276060936',
  phoneDisplay: '+91 72760 60936',
  whatsappNumber: '917276060936', // digits only for wa.me
  email: 'sourabhmedical10@gmail.com',
  addressLine1: 'Shop no 2, Parijat apartment',
  addressLine2: 'Madhavbaug Society, Shivthirth Nagar, Kothrud',
  cityStatePin: 'Pune, Maharashtra 411038',
  fullAddress:
    'Shop no 2, Parijat apartment, Madhavbaug Society, Shivthirth Nagar, Kothrud, Pune, Maharashtra 411038',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Saurabh+Medical+Shop+no+2+Parijat+apartment+Madhavbaug+Society+Shivthirth+Nagar+Kothrud+Pune+411038',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Shop+no+2+Parijat+apartment+Madhavbaug+Society+Shivthirth+Nagar+Kothrud+Pune+411038',
  coordinatesLabel: 'Kothrud, Pune 411038',
  responseEstimate: 'Under 15 mins',
  schedule: [
    { dayIndex: 1, dayName: 'Monday', shortName: 'Mon', openHour: 8, openMinute: 30, closeHour: 23, closeMinute: 0 },
    { dayIndex: 2, dayName: 'Tuesday', shortName: 'Tue', openHour: 8, openMinute: 30, closeHour: 23, closeMinute: 0 },
    { dayIndex: 3, dayName: 'Wednesday', shortName: 'Wed', openHour: 8, openMinute: 30, closeHour: 23, closeMinute: 0 },
    { dayIndex: 4, dayName: 'Thursday', shortName: 'Thu', openHour: 8, openMinute: 30, closeHour: 23, closeMinute: 0 },
    { dayIndex: 5, dayName: 'Friday', shortName: 'Fri', openHour: 8, openMinute: 30, closeHour: 23, closeMinute: 0 },
    { dayIndex: 6, dayName: 'Saturday', shortName: 'Sat', openHour: 8, openMinute: 30, closeHour: 23, closeMinute: 0 },
    { dayIndex: 0, dayName: 'Sunday', shortName: 'Sun', openHour: 9, openMinute: 30, closeHour: 23, closeMinute: 0 },
  ] as DaySchedule[],
  landmarks: [
    {
      id: 'society',
      from: 'Madhavbaug Society',
      distance: 'Inside Society Lane',
      instruction: 'Located at Shop no 2 inside Parijat apartment within Madhavbaug Society.',
    },
    {
      id: 'nagar',
      from: 'Shivthirth Nagar, Kothrud',
      distance: 'Ground Floor · Kothrud',
      instruction: 'Enter Madhavbaug Society from Shivthirth Nagar and head to Parijat apartment.',
    },
    {
      id: 'parking',
      from: 'Quick-Pickup Access',
      distance: 'Ground Level',
      instruction: 'Convenient street-level access for quick medicine pickups and drop-offs.',
    },
  ] as LandmarkDirection[],
  otcCategories: [
    'Pain & Fever Relief',
    'Cold, Cough & Allergy',
    'Vitamins & Daily Nutrition',
    'Diabetes & BP Monitoring',
    'Mother & Baby Care',
    'First Aid & Wound Care',
  ],
  inquiryCategories: [
    'Prescription Medicines',
    'Monthly Chronic Refill',
    'OTC & Daily Wellness',
    'Home Medical Devices',
    'General Pharmacy Question',
  ],
} as const;
