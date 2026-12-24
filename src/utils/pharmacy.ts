import { STORE_CONFIG, type DaySchedule } from '../config/storeConfig';

export type ContactChannel = 'whatsapp' | 'email';
export type FulfillmentMode = 'pickup' | 'delivery';

export interface InquiryFormData {
  customerName: string;
  customerPhone: string;
  category: string;
  fulfillment: FulfillmentMode;
  message: string;
}

export interface InquiryValidationErrors {
  customerName?: string;
  customerPhone?: string;
  message?: string;
}

export interface StoreOpenStatus {
  isOpen: boolean;
  statusLabel: string;
  detailLabel: string;
  todaySchedule: DaySchedule;
}

export function formatTime12h(hour: number, minute: number): string {
  const period = hour >= 12 ? 'PM' : 'AM';
  const normalizedHour = hour % 12 === 0 ? 12 : hour % 12;
  const paddedMinute = String(minute).padStart(2, '0');
  return `${normalizedHour}:${paddedMinute} ${period}`;
}

export function formatScheduleRange(day: DaySchedule): string {
  if (day.isClosed) {
    return 'Closed';
  }
  return `${formatTime12h(day.openHour, day.openMinute)} – ${formatTime12h(day.closeHour, day.closeMinute)}`;
}

export function getStoreOpenStatus(
  now: Date = new Date(),
  schedule: readonly DaySchedule[] = STORE_CONFIG.schedule
): StoreOpenStatus {
  const currentDayIndex = now.getDay();
  const todaySchedule =
    schedule.find((entry) => entry.dayIndex === currentDayIndex) ?? schedule[0];

  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = todaySchedule.openHour * 60 + todaySchedule.openMinute;
  const closeMinutes = todaySchedule.closeHour * 60 + todaySchedule.closeMinute;

  if (!todaySchedule.isClosed && currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    return {
      isOpen: true,
      statusLabel: 'Open now',
      detailLabel: `Closes at ${formatTime12h(todaySchedule.closeHour, todaySchedule.closeMinute)}`,
      todaySchedule,
    };
  }

  if (!todaySchedule.isClosed && currentMinutes < openMinutes) {
    return {
      isOpen: false,
      statusLabel: 'Closed now',
      detailLabel: `Opens today at ${formatTime12h(todaySchedule.openHour, todaySchedule.openMinute)}`,
      todaySchedule,
    };
  }

  // Find next open day
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIndex = (currentDayIndex + offset) % 7;
    const nextDay = schedule.find((entry) => entry.dayIndex === nextIndex);
    if (nextDay && !nextDay.isClosed) {
      const dayPrefix = offset === 1 ? 'tomorrow' : nextDay.shortName;
      return {
        isOpen: false,
        statusLabel: 'Closed now',
        detailLabel: `Opens ${dayPrefix} at ${formatTime12h(nextDay.openHour, nextDay.openMinute)}`,
        todaySchedule,
      };
    }
  }

  return {
    isOpen: false,
    statusLabel: 'Closed now',
    detailLabel: 'Call pharmacy for holiday hours',
    todaySchedule,
  };
}

export function extractDigits(input: string): string {
  return input.replace(/\D/g, '');
}

export function validateInquiryForm(data: InquiryFormData): {
  isValid: boolean;
  errors: InquiryValidationErrors;
} {
  const errors: InquiryValidationErrors = {};

  const trimmedName = data.customerName.trim();
  if (trimmedName.length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }

  const phoneDigits = extractDigits(data.customerPhone);
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.customerPhone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  const trimmedMessage = data.message.trim();
  if (trimmedMessage.length < 5) {
    errors.message = 'Please list the medicine names or briefly describe what you need.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatInquiryMessage(data: InquiryFormData): string {
  const fulfillmentText =
    data.fulfillment === 'pickup' ? 'In-store pickup' : 'Local delivery inquiry';
  return [
    `Hello ${STORE_CONFIG.businessName},`,
    '',
    `Name: ${data.customerName.trim()}`,
    `Phone: ${data.customerPhone.trim()}`,
    `Category: ${data.category}`,
    `Preference: ${fulfillmentText}`,
    '',
    `Medicine / Requirement:`,
    data.message.trim(),
  ].join('\n');
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  text?: string
): string {
  const cleanNumber = extractDigits(whatsappNumber);
  if (!text || text.trim().length === 0) {
    return `https://wa.me/${cleanNumber}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text.trim())}`;
}

export function buildMailtoUrl(
  email: string,
  subject: string,
  body: string
): string {
  const params = new URLSearchParams({
    subject: subject.trim(),
    body: body.trim(),
  });
  return `mailto:${email}?${params.toString().replace(/\+/g, '%20')}`;
}
