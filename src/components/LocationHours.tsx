import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { formatScheduleRange, type StoreOpenStatus } from '../utils/pharmacy';

interface LocationHoursProps {
  openStatus: StoreOpenStatus;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

type MapPanelTab = 'map' | 'landmarks';

export function LocationHours({
  openStatus,
  copiedKey,
  onCopy,
}: LocationHoursProps) {
  const [activeTab, setActiveTab] = useState<MapPanelTab>('map');
  const [zoom, setZoom] = useState<number>(1);
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('pharmacy');

  const handleZoomIn = () => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))));
  const handleZoomReset = () => {
    setZoom(1);
    setSelectedLandmarkId('pharmacy');
  };

  const selectedCaption =
    selectedLandmarkId === 'pharmacy'
      ? `${STORE_CONFIG.businessName} — Shop no 2, Parijat apartment, Madhavbaug Society`
      : selectedLandmarkId === 'society'
        ? 'Madhavbaug Society — Residential society lane in Shivthirth Nagar, Kothrud'
        : selectedLandmarkId === 'nagar'
          ? 'Shivthirth Nagar, Kothrud — Pune, Maharashtra 411038'
          : 'Quick-Pickup Access — Ground-level entry outside Parijat apartment';

  return (
    <section id="location" className="py-16 sm:py-22 border-t border-[#E2E8E5]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[54ch]">
            <p className="text-[13px] font-medium text-[#0D6E52]">
              Google Maps &amp; Store Hours
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1F1C]">
              Visit {STORE_CONFIG.businessName} in person.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={STORE_CONFIG.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0D6E52] hover:bg-[#0A5942] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
            <a
              href={STORE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F1F1C] bg-[#FFFFFF] border border-[#D4DDD9] hover:bg-[#EDF3F0] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open on Google Maps</span>
            </a>
          </div>
        </div>

        {/* Main 2-column layout: Interactive Location Map + Weekly Hours & Address */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Neighborhood Map & Landmark Guide */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E8E5] bg-[#FFFFFF] overflow-hidden flex flex-col justify-between">
            {/* Map toolbar with segmented tab control */}
            <div className="px-5 py-4 border-b border-[#E2E8E5] flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Location view mode"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F1F5F3]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'map'}
                  onClick={() => setActiveTab('map')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'map'
                      ? 'bg-[#FFFFFF] text-[#0F1F1C] shadow-xs'
                      : 'text-[#475854] hover:text-[#0F1F1C]'
                  }`}
                >
                  Neighborhood Map
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'landmarks'}
                  onClick={() => setActiveTab('landmarks')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'landmarks'
                      ? 'bg-[#FFFFFF] text-[#0F1F1C] shadow-xs'
                      : 'text-[#475854] hover:text-[#0F1F1C]'
                  }`}
                >
                  Landmark Directions
                </button>
              </div>

              {activeTab === 'map' ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    aria-label="Zoom out map"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#D4DDD9] text-[#0F1F1C] hover:bg-[#F1F5F3] transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    aria-label="Zoom in map"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#D4DDD9] text-[#0F1F1C] hover:bg-[#F1F5F3] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomReset}
                    aria-label="Reset map zoom"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#D4DDD9] text-[#0F1F1C] hover:bg-[#F1F5F3] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <span className="font-mono text-xs text-[#5A6C68] tabular-nums">
                  {STORE_CONFIG.coordinatesLabel}
                </span>
              )}
            </div>

            {activeTab === 'map' ? (
              <div className="relative flex-1 min-h-[340px] sm:min-h-[380px] bg-[#EEF3F0] overflow-hidden flex flex-col justify-between">
                {/* Interactive Architectural Street Map SVG */}
                <div className="relative flex-1 overflow-hidden">
                  <svg
                    viewBox="0 0 640 360"
                    role="img"
                    aria-label="Interactive street map showing Saurabh Medical at Shop no 2, Parijat apartment, Madhavbaug Society, Shivthirth Nagar, Kothrud"
                    className="w-full h-full object-cover transition-transform duration-200 ease-out"
                    style={{ transform: `scale(${zoom})`, transformOrigin: '52% 48%' }}
                  >
                    {/* Base parcels */}
                    <rect width="640" height="360" fill="#EDF2EF" />
                    {/* Area Block */}
                    <rect x="26" y="24" width="168" height="106" rx="10" fill="#DCEAE2" />
                    <text
                      x="54"
                      y="82"
                      fill="#4B6E5E"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Kothrud, Pune
                    </text>

                    {/* Commercial & Clinic Buildings */}
                    <rect x="246" y="28" width="176" height="96" rx="8" fill="#E1E8E4" stroke="#CFDAD5" />
                    <rect x="466" y="28" width="146" height="114" rx="8" fill="#E1E8E4" stroke="#CFDAD5" />
                    <rect x="26" y="182" width="168" height="148" rx="8" fill="#E1E8E4" stroke="#CFDAD5" />
                    <rect
                      x="246"
                      y="182"
                      width="178"
                      height="114"
                      rx="8"
                      fill="#FFFFFF"
                      stroke="#0D6E52"
                      strokeWidth="1.5"
                    />
                    <rect x="466" y="182" width="146" height="148" rx="8" fill="#E1E8E4" stroke="#CFDAD5" />

                    {/* Roads */}
                    <path d="M0 154 H640" stroke="#FFFFFF" strokeWidth="30" />
                    <path d="M0 154 H640" stroke="#D5DFDA" strokeWidth="1" strokeDasharray="6 6" />
                    <path d="M220 0 V360" stroke="#FFFFFF" strokeWidth="26" />
                    <path d="M444 0 V360" stroke="#FFFFFF" strokeWidth="20" />
                    <path d="M0 326 H640" stroke="#FFFFFF" strokeWidth="18" />

                    {/* Road Labels */}
                    <text
                      x="278"
                      y="158"
                      fill="#5A6C68"
                      fontSize="10.5"
                      fontWeight="600"
                      letterSpacing="0.05em"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      SHIVTHIRTH NAGAR
                    </text>
                    <text
                      x="224"
                      y="272"
                      fill="#5A6C68"
                      fontSize="10"
                      fontWeight="600"
                      letterSpacing="0.05em"
                      transform="rotate(-90 224 272)"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      MADHAVBAUG LN
                    </text>

                    {/* Building Labels */}
                    <text
                      x="262"
                      y="202"
                      fill="#0D6E52"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      PARIJAT APARTMENT
                    </text>
                    <text
                      x="262"
                      y="216"
                      fill="#475854"
                      fontSize="10"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Shop no 2 · Ground Floor
                    </text>

                    {/* Clickable Landmark Pins */}
                    {/* Madhavbaug Society */}
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label="Select Madhavbaug Society landmark"
                      onClick={() => setSelectedLandmarkId('society')}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLandmarkId('society');
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <circle
                        cx="334"
                        cy="84"
                        r="11"
                        fill={selectedLandmarkId === 'society' ? '#0F1F1C' : '#FFFFFF'}
                        stroke="#475854"
                        strokeWidth="2"
                      />
                      <text
                        x="334"
                        y="88"
                        textAnchor="middle"
                        fill={selectedLandmarkId === 'society' ? '#FFFFFF' : '#0F1F1C'}
                        fontSize="11"
                        fontWeight="700"
                      >
                        M
                      </text>
                      <text
                        x="334"
                        y="112"
                        textAnchor="middle"
                        fill="#32433F"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        Madhavbaug Society
                      </text>
                    </g>

                    {/* Parking Bay */}
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label="Select Parking Bay landmark"
                      onClick={() => setSelectedLandmarkId('parking')}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLandmarkId('parking');
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <circle
                        cx="402"
                        cy="238"
                        r="10"
                        fill={selectedLandmarkId === 'parking' ? '#0F1F1C' : '#FFFFFF'}
                        stroke="#475854"
                        strokeWidth="2"
                      />
                      <text
                        x="402"
                        y="242"
                        textAnchor="middle"
                        fill={selectedLandmarkId === 'parking' ? '#FFFFFF' : '#0F1F1C'}
                        fontSize="10"
                        fontWeight="700"
                      >
                        P
                      </text>
                    </g>

                    {/* Shivthirth Nagar */}
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label="Select Shivthirth Nagar landmark"
                      onClick={() => setSelectedLandmarkId('nagar')}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLandmarkId('nagar');
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <circle
                        cx="126"
                        cy="154"
                        r="10"
                        fill={selectedLandmarkId === 'nagar' ? '#0F1F1C' : '#FFFFFF'}
                        stroke="#475854"
                        strokeWidth="2"
                      />
                      <text
                        x="126"
                        y="158"
                        textAnchor="middle"
                        fill={selectedLandmarkId === 'nagar' ? '#FFFFFF' : '#0F1F1C'}
                        fontSize="10"
                        fontWeight="700"
                      >
                        S
                      </text>
                      <text
                        x="126"
                        y="136"
                        textAnchor="middle"
                        fill="#32433F"
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        Shivthirth Nagar
                      </text>
                    </g>

                    {/* Primary Pin: Saurabh Medical */}
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label="Select Saurabh Medical Pharmacy pin"
                      onClick={() => setSelectedLandmarkId('pharmacy')}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLandmarkId('pharmacy');
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <circle cx="334" cy="240" r="22" fill="#0D6E52" fillOpacity="0.14" />
                      <circle cx="334" cy="240" r="13" fill="#0D6E52" stroke="#FFFFFF" strokeWidth="3" />
                      <path d="M334 234.5 V245.5 M328.5 240 H339.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
                      <rect x="272" y="260" width="124" height="24" rx="6" fill="#0F1F1C" />
                      <text
                        x="334"
                        y="276"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        Saurabh Medical
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Selected Map Landmark Caption Bar */}
                <div className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E2E8E5] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs sm:text-[13px] font-medium text-[#0F1F1C]">
                    {selectedCaption}
                  </p>
                  <button
                    type="button"
                    onClick={() => onCopy('maps-link', STORE_CONFIG.googleMapsUrl)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6E52] hover:text-[#0A5942] whitespace-nowrap cursor-pointer"
                  >
                    {copiedKey === 'maps-link' ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Maps Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Maps Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 p-6 sm:p-7 bg-[#FFFFFF] flex flex-col justify-between">
                <ul className="divide-y divide-[#E8EEEC]">
                  {STORE_CONFIG.landmarks.map((item) => (
                    <li key={item.id} className="py-5 first:pt-1 last:pb-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-semibold text-[#0F1F1C]">
                          From {item.from}
                        </h3>
                        <span className="font-mono text-xs text-[#0D6E52] tabular-nums">
                          {item.distance}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475854]">
                        {item.instruction}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[#E2E8E5] flex flex-wrap items-center justify-between gap-3 text-xs text-[#475854]">
                  <span>Wheelchair &amp; senior-friendly ground-floor entry.</span>
                  <a
                    href={STORE_CONFIG.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0D6E52] hover:underline underline-offset-4"
                  >
                    Launch Turn-by-Turn Directions
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right: Address + Full Weekly Opening Hours Table */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E2E8E5] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Store Address */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E2E8E5]">
                <div>
                  <h3 className="text-sm font-semibold text-[#0F1F1C] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#0D6E52] shrink-0" aria-hidden="true" />
                    <span>Store Address</span>
                  </h3>
                  <address className="mt-2.5 not-italic text-sm leading-relaxed text-[#475854]">
                    {STORE_CONFIG.addressLine1}
                    <br />
                    {STORE_CONFIG.addressLine2}
                    <br />
                    {STORE_CONFIG.cityStatePin}
                  </address>
                </div>

                <button
                  type="button"
                  onClick={() => onCopy('store-address', STORE_CONFIG.fullAddress)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F1F1C] border border-[#D4DDD9] hover:bg-[#F1F5F3] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedKey === 'store-address' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0D6E52]" aria-hidden="true" />
                      <span className="text-[#0D6E52]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Weekly Hours */}
              <div className="pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#0F1F1C] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#0D6E52] shrink-0" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </h3>
                  <span className="text-xs font-semibold text-[#0D6E52] tabular-nums">
                    {openStatus.statusLabel} · {openStatus.detailLabel}
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-[#EEF2F0] text-sm">
                  {STORE_CONFIG.schedule.map((day) => {
                    const isToday = day.dayIndex === openStatus.todaySchedule.dayIndex;
                    return (
                      <div
                        key={day.dayName}
                        className={`py-2.5 flex items-center justify-between gap-4 ${
                          isToday ? 'font-semibold text-[#0F1F1C]' : 'text-[#475854]'
                        }`}
                      >
                        <dt className="flex items-center gap-2">
                          <span>{day.dayName}</span>
                          {isToday && (
                            <span className="text-xs font-medium text-[#0D6E52]">
                              · Today
                            </span>
                          )}
                        </dt>
                        <dd className="font-mono text-[13px] tabular-nums">
                          {formatScheduleRange(day)}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E2E8E5] text-xs text-[#5A6C68] flex flex-wrap items-center justify-between gap-2">
              <span>Drug License {STORE_CONFIG.licenseNumber}</span>
              <span>Open on most public holidays</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
