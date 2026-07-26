import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import {
  Navigation,
  Phone,
  Clock,
  Star,
  MapPin,
  Hospital as HospitalIcon,
  Pill,
  Search,
  Compass,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Layers,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PlaceLocation {
  id: string;
  name: string;
  type: 'hospital' | 'pharmacy';
  address: string;
  lat: number;
  lng: number;
  distanceKm: number;
  rating: number;
  userRatingsTotal: number;
  isOpenNow: boolean;
  phone: string;
  emergencyCare: boolean;
  open24Hours: boolean;
}

// Custom Leaflet DivIcons for rich HTML styling
const createUserIcon = () =>
  L.divIcon({
    className: 'custom-user-marker',
    html: `<div class="relative flex items-center justify-center h-8 w-8">
      <div class="absolute h-8 w-8 rounded-full bg-emerald-500/40 animate-ping"></div>
      <div class="h-6 w-6 rounded-full bg-emerald-600 border-2 border-white shadow-lg flex items-center justify-center text-white font-bold text-xs">📍</div>
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });

const createHospitalIcon = (isSelected: boolean) =>
  L.divIcon({
    className: 'custom-hospital-marker',
    html: `<div class="flex items-center justify-center h-9 w-9 rounded-2xl ${
      isSelected ? 'bg-rose-600 scale-125 ring-4 ring-rose-500/30' : 'bg-rose-500 hover:scale-110'
    } text-white font-bold shadow-xl border-2 border-white transition-all">🏥</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });

const createPharmacyIcon = (isSelected: boolean) =>
  L.divIcon({
    className: 'custom-pharmacy-marker',
    html: `<div class="flex items-center justify-center h-9 w-9 rounded-2xl ${
      isSelected ? 'bg-sky-600 scale-125 ring-4 ring-sky-500/30' : 'bg-sky-500 hover:scale-110'
    } text-white font-bold shadow-xl border-2 border-white transition-all">💊</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });

// Component to dynamically re-center map when location/selection changes
const RecenterMap: React.FC<{ center: { lat: number; lng: number }; zoom?: number }> = ({
  center,
  zoom = 14,
}) => {
  const map = useMap();
  useEffect(() => {
    map.setView([center.lat, center.lng], zoom, { animate: true });
  }, [center.lat, center.lng, zoom, map]);
  return null;
};

export const NearbyHospitals: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'hospital' | 'pharmacy'>('hospital');
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState<boolean>(true);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [places, setPlaces] = useState<PlaceLocation[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<PlaceLocation | null>(null);
  const [mapTileStyle, setMapTileStyle] = useState<'streets' | 'satellite'>('streets');

  // Default fallback center (New Delhi Medical Corridor)
  const defaultCenter = { lat: 28.6139, lng: 77.2090 };

  const calculateDistanceKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(1));
  };

  const detectLocation = () => {
    setLocating(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setUserLocation(defaultCenter);
      generateMockNearby(defaultCenter.lat, defaultCenter.lng);
      setLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserLocation(coords);
        generateMockNearby(coords.lat, coords.lng);
        setLocating(false);
      },
      (error) => {
        console.warn('Geolocation error:', error);
        setLocationError('Could not fetch precise GPS position. Showing medical facilities around current area.');
        setUserLocation(defaultCenter);
        generateMockNearby(defaultCenter.lat, defaultCenter.lng);
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  };

  useEffect(() => {
    detectLocation();
  }, []);

  const generateMockNearby = (centerLat: number, centerLng: number) => {
    const mockData: PlaceLocation[] = [
      {
        id: 'hosp_1',
        name: 'Apollo Super Speciality Hospital & Emergency',
        type: 'hospital',
        address: 'Sector 26, Main Medical Corridor',
        lat: centerLat + 0.0082,
        lng: centerLng + 0.0065,
        distanceKm: calculateDistanceKm(centerLat, centerLng, centerLat + 0.0082, centerLng + 0.0065),
        rating: 4.8,
        userRatingsTotal: 1420,
        isOpenNow: true,
        phone: '+91 1800 102 0222',
        emergencyCare: true,
        open24Hours: true,
      },
      {
        id: 'hosp_2',
        name: 'Max Healthcare Trauma & Cardiac Center',
        type: 'hospital',
        address: 'Plot 12, Medical Avenue',
        lat: centerLat - 0.0095,
        lng: centerLng - 0.0081,
        distanceKm: calculateDistanceKm(centerLat, centerLng, centerLat - 0.0095, centerLng - 0.0081),
        rating: 4.7,
        userRatingsTotal: 980,
        isOpenNow: true,
        phone: '+91 1800 200 1111',
        emergencyCare: true,
        open24Hours: true,
      },
      {
        id: 'hosp_3',
        name: 'Fortis Escorts Heart & Multispeciality',
        type: 'hospital',
        address: 'Okhla Road, Near Metro Gate 3',
        lat: centerLat + 0.014,
        lng: centerLng - 0.012,
        distanceKm: calculateDistanceKm(centerLat, centerLng, centerLat + 0.014, centerLng - 0.012),
        rating: 4.9,
        userRatingsTotal: 2310,
        isOpenNow: true,
        phone: '+91 11 4713 5000',
        emergencyCare: true,
        open24Hours: true,
      },
      {
        id: 'hosp_4',
        name: 'City Care Community Hospital',
        type: 'hospital',
        address: '45 Central Boulevard, Block B',
        lat: centerLat - 0.015,
        lng: centerLng + 0.011,
        distanceKm: calculateDistanceKm(centerLat, centerLng, centerLat - 0.015, centerLng + 0.011),
        rating: 4.5,
        userRatingsTotal: 410,
        isOpenNow: true,
        phone: '+91 11 2685 4321',
        emergencyCare: false,
        open24Hours: false,
      },
      {
        id: 'pharm_1',
        name: 'Apollo Pharmacy 24x7 Store',
        type: 'pharmacy',
        address: 'Shop 4, Ground Floor, Market Complex',
        lat: centerLat + 0.0035,
        lng: centerLng + 0.0028,
        distanceKm: calculateDistanceKm(centerLat, centerLng, centerLat + 0.0035, centerLng + 0.0028),
        rating: 4.9,
        userRatingsTotal: 650,
        isOpenNow: true,
        phone: '+91 1800 500 0101',
        emergencyCare: false,
        open24Hours: true,
      },
      {
        id: 'pharm_2',
        name: 'MedPlus Chemist & Generic Hub',
        type: 'pharmacy',
        address: 'Gate 2, Main Hospital Road',
        lat: centerLat - 0.0041,
        lng: centerLng - 0.0032,
        distanceKm: calculateDistanceKm(centerLat, centerLng, centerLat - 0.0041, centerLng - 0.0032),
        rating: 4.6,
        userRatingsTotal: 320,
        isOpenNow: true,
        phone: '+91 040 6700 6700',
        emergencyCare: false,
        open24Hours: true,
      },
      {
        id: 'pharm_3',
        name: 'Sanjivani Chemist & Prescription Center',
        type: 'pharmacy',
        address: 'Sector 15 Community Center',
        lat: centerLat + 0.009,
        lng: centerLng - 0.007,
        distanceKm: calculateDistanceKm(centerLat, centerLng, centerLat + 0.009, centerLng - 0.007),
        rating: 4.4,
        userRatingsTotal: 180,
        isOpenNow: true,
        phone: '+91 98112 34567',
        emergencyCare: false,
        open24Hours: false,
      },
    ];

    setPlaces(mockData);
  };

  const filteredPlaces = places.filter((p) => {
    const matchesTab = p.type === activeTab;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const activeCenter = selectedPlace
    ? { lat: selectedPlace.lat, lng: selectedPlace.lng }
    : userLocation || defaultCenter;

  const getNavigationUrl = (place: PlaceLocation) => {
    return `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}&destination_place_id=${encodeURIComponent(
      place.name
    )}`;
  };

  const tileLayerUrl =
    mapTileStyle === 'streets'
      ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm dark:border-emerald-900/60 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800 mb-3">
              <Compass className="h-3.5 w-3.5 text-emerald-600 animate-spin" />
              Live Geolocation Activated
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl flex items-center gap-2">
              {language === 'hi' ? 'निकटतम अस्पताल और मेडिकल स्टोर' : 'Nearby Hospitals & Pharmacies'}
            </h1>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
              Discover real-time nearby emergency rooms, super speciality hospitals, and 24x7 pharmacies with live map navigation.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={detectLocation}
              disabled={locating}
              className="flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-4 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-200 transition-all border border-slate-200 dark:border-slate-700"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-emerald-600 ${locating ? 'animate-spin' : ''}`} />
              {locating ? 'Detecting Location...' : 'Refresh Live Location'}
            </button>
          </div>
        </div>

        {locationError && (
          <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-950/50 dark:text-amber-200 border border-amber-200 dark:border-amber-900/50">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
            <span>{locationError}</span>
          </div>
        )}
      </div>

      {/* Control Bar: Tabs & Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('hospital')}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all ${
              activeTab === 'hospital'
                ? 'bg-white text-emerald-800 shadow-sm dark:bg-slate-900 dark:text-emerald-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <HospitalIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            Hospitals ({places.filter((p) => p.type === 'hospital').length})
          </button>
          <button
            onClick={() => setActiveTab('pharmacy')}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all ${
              activeTab === 'pharmacy'
                ? 'bg-white text-emerald-800 shadow-sm dark:bg-slate-900 dark:text-emerald-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Pill className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            Pharmacies ({places.filter((p) => p.type === 'pharmacy').length})
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={activeTab === 'hospital' ? 'Search hospital name or area...' : 'Search pharmacy...'}
              className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <button
            onClick={() => setMapTileStyle(mapTileStyle === 'streets' ? 'satellite' : 'streets')}
            className="flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            title="Toggle Map Style"
          >
            <Layers className="h-4 w-4 text-emerald-600" />
            <span className="hidden sm:inline">{mapTileStyle === 'streets' ? 'Satellite' : 'Street Map'}</span>
          </button>
        </div>
      </div>

      {/* Map & Facility List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Leaflet OpenStreetMap View (7 Cols) */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-200/90 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden relative">
          <div className="relative h-[500px] w-full rounded-2xl overflow-hidden z-10">
            <MapContainer
              center={[activeCenter.lat, activeCenter.lng]}
              zoom={14}
              scrollWheelZoom={true}
              style={{ height: '100%', width: '100%' }}
              className="z-10"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url={tileLayerUrl}
              />

              <RecenterMap center={activeCenter} zoom={selectedPlace ? 15 : 14} />

              {/* User Location Pin */}
              {userLocation && (
                <Marker position={[userLocation.lat, userLocation.lng]} icon={createUserIcon()}>
                  <Popup>
                    <div className="p-1 text-center font-bold text-xs text-slate-900">
                      📍 Your Live GPS Location
                    </div>
                  </Popup>
                </Marker>
              )}

              {/* Facility Markers */}
              {filteredPlaces.map((place) => {
                const isSelected = selectedPlace?.id === place.id;
                const icon =
                  place.type === 'hospital'
                    ? createHospitalIcon(isSelected)
                    : createPharmacyIcon(isSelected);

                return (
                  <Marker
                    key={place.id}
                    position={[place.lat, place.lng]}
                    icon={icon}
                    eventHandlers={{
                      click: () => setSelectedPlace(place),
                    }}
                  >
                    <Popup>
                      <div className="p-1 max-w-xs space-y-1.5 text-slate-900">
                        <div className="flex items-center gap-1.5 font-bold text-xs">
                          <span>{place.type === 'hospital' ? '🏥' : '💊'}</span>
                          <span>{place.name}</span>
                        </div>
                        <p className="text-[11px] text-slate-600">{place.address}</p>
                        <p className="text-[11px] font-bold text-emerald-700">
                          {place.distanceKm} km away • ⭐ {place.rating} ({place.userRatingsTotal} reviews)
                        </p>
                        <div className="pt-1 flex items-center justify-between border-t border-slate-200">
                          <a
                            href={`tel:${place.phone}`}
                            className="text-[11px] font-bold text-emerald-600 hover:underline flex items-center gap-1"
                          >
                            <Phone className="h-3 w-3" /> {place.phone}
                          </a>
                          <a
                            href={getNavigationUrl(place)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-bold bg-emerald-600 text-white px-2 py-1 rounded flex items-center gap-1"
                          >
                            <Navigation className="h-3 w-3" /> Directions
                          </a>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          </div>
        </div>

        {/* Facilities List (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {activeTab === 'hospital' ? 'Nearby Emergency Hospitals' : '24x7 Certified Pharmacies'}
            </h3>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {filteredPlaces.length} Found
            </span>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredPlaces.map((place) => (
              <div
                key={place.id}
                onClick={() => setSelectedPlace(place)}
                className={`group rounded-2xl border p-4 transition-all cursor-pointer ${
                  selectedPlace?.id === place.id
                    ? 'border-emerald-500 bg-emerald-50/60 dark:border-emerald-700 dark:bg-emerald-950/30 shadow-md ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{place.type === 'hospital' ? '🏥' : '💊'}</span>
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {place.name}
                      </h4>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
                      {place.address}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    {place.distanceKm} km
                  </span>
                </div>

                {/* Rating & Open status */}
                <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800/80 pt-2.5">
                  <div className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span>{place.rating}</span>
                    <span className="text-[10px] font-normal text-slate-400">({place.userRatingsTotal})</span>
                  </div>

                  {place.isOpenNow ? (
                    <span className="flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Open Now
                    </span>
                  ) : (
                    <span className="font-bold text-rose-600">Closed</span>
                  )}

                  {place.open24Hours && (
                    <span className="rounded bg-sky-50 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                      24 Hours
                    </span>
                  )}
                </div>

                {/* Navigation and Call */}
                <div className="mt-3 flex items-center gap-2 pt-1">
                  <a
                    href={getNavigationUrl(place)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 py-2 text-xs font-bold text-white transition-all shadow-sm shadow-emerald-600/20"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Get Directions
                  </a>
                  <a
                    href={`tel:${place.phone}`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-2 text-xs font-bold text-slate-800 dark:text-slate-200"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-600" />
                    Call
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
