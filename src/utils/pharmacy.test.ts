import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatInquiryMessage,
  formatScheduleRange,
  formatTime12h,
  getStoreOpenStatus,
  validateInquiryForm,
} from './pharmacy';
import { STORE_CONFIG } from '../config/storeConfig';

test('formatTime12h formats morning, noon, evening, and midnight properly', () => {
  assert.equal(formatTime12h(8, 30), '8:30 AM');
  assert.equal(formatTime12h(12, 0), '12:00 PM');
  assert.equal(formatTime12h(22, 0), '10:00 PM');
  assert.equal(formatTime12h(0, 15), '12:15 AM');
});

test('formatScheduleRange prints clean range or Closed', () => {
  assert.equal(formatScheduleRange(STORE_CONFIG.schedule[0]), '8:30 AM – 11:00 PM');
  assert.equal(
    formatScheduleRange({
      dayIndex: 0,
      dayName: 'Sunday',
      shortName: 'Sun',
      openHour: 0,
      openMinute: 0,
      closeHour: 0,
      closeMinute: 0,
      isClosed: true,
    }),
    'Closed'
  );
});

test('getStoreOpenStatus detects open weekday afternoon', () => {
  // Wednesday, Dec 23, 2026 at 14:15
  const wedAfternoon = new Date(2026, 11, 23, 14, 15);
  const status = getStoreOpenStatus(wedAfternoon);
  assert.equal(status.isOpen, true);
  assert.equal(status.statusLabel, 'Open now');
  assert.equal(status.detailLabel, 'Closes at 11:00 PM');
});

test('getStoreOpenStatus detects early morning before opening', () => {
  // Thursday, Dec 24, 2026 at 7:00 AM
  const earlyMorning = new Date(2026, 11, 24, 7, 0);
  const status = getStoreOpenStatus(earlyMorning);
  assert.equal(status.isOpen, false);
  assert.equal(status.statusLabel, 'Closed now');
  assert.equal(status.detailLabel, 'Opens today at 8:30 AM');
});

test('getStoreOpenStatus rolls over to Sunday opening after Saturday close', () => {
  // Saturday, Dec 26, 2026 at 23:30
  const satLate = new Date(2026, 11, 26, 23, 30);
  const status = getStoreOpenStatus(satLate);
  assert.equal(status.isOpen, false);
  assert.equal(status.statusLabel, 'Closed now');
  assert.equal(status.detailLabel, 'Opens tomorrow at 9:30 AM');
});

test('validateInquiryForm rejects invalid fields and accepts valid data', () => {
  const invalid = validateInquiryForm({
    customerName: 'A',
    customerPhone: '12345',
    category: 'Prescription Medicines',
    fulfillment: 'pickup',
    message: 'hi',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.customerName);
  assert.ok(invalid.errors.customerPhone);
  assert.ok(invalid.errors.message);

  const valid = validateInquiryForm({
    customerName: 'Rohan Sharma',
    customerPhone: '+91 98204 51720',
    category: 'Prescription Medicines',
    fulfillment: 'delivery',
    message: 'Checking availability for Dolo 650 and Telma 40 strip',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppUrl and buildMailtoUrl encode messages cleanly', () => {
  const formatted = formatInquiryMessage({
    customerName: 'Priya Patel',
    customerPhone: '9876543210',
    category: 'OTC & Daily Wellness',
    fulfillment: 'pickup',
    message: 'Need Vitamin D3 60K capsules and digital thermometer',
  });

  const waUrl = buildWhatsAppUrl('+91 72760 60936', formatted);
  assert.ok(waUrl.startsWith('https://wa.me/917276060936?text='));
  assert.ok(waUrl.includes(encodeURIComponent('Priya Patel')));

  const mailUrl = buildMailtoUrl(
    'sourabhmedical10@gmail.com',
    'Medicine Inquiry - Priya Patel',
    formatted
  );
  assert.ok(mailUrl.startsWith('mailto:sourabhmedical10@gmail.com?'));
  assert.ok(mailUrl.includes('subject=Medicine%20Inquiry%20-%20Priya%20Patel'));
  assert.ok(mailUrl.includes(encodeURIComponent('In-store pickup')));
});
