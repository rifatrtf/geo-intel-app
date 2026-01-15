import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface LocationResult {
  lat: number;
  lon: number;
  address: string;
  accuracy: number;
}

interface MapComponentProps {
  result: LocationResult | null;
}

// Custom marker icon
const customIcon = L.divIcon({
  html: `
    <div style="
      background-color: #ef4444;
      width: 36px;
      height: 36px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <div style="
        transform: rotate(45deg);
        color: white;
        font-size: 16px;
      ">
        📡
      </div>
    </div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -36],
  className: 'custom-marker',
});

export default function MapComponent({ result }: MapComponentProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current) {
      // Initialize map
      mapRef.current = L.map('map', {
        zoomControl: true,
        attributionControl: true,
        zoomAnimation: true,
        fadeAnimation: true,
      }).setView([23.8103, 90.4125], 8); // Bangladesh center

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> | RTF GEO TOOL',
        maxZoom: 19,
        minZoom: 4,
      }).addTo(mapRef.current);
    }

    // Update marker when result changes
    if (result && mapRef.current) {
      // Remove existing marker
      if (markerRef.current) {
        mapRef.current.removeLayer(markerRef.current);
      }

      // Add new marker
      markerRef.current = L.marker([result.lat, result.lon], {
        icon: customIcon,
      })
        .addTo(mapRef.current)
        .bindPopup(`
          <div style="min-width: 250px; font-family: 'Segoe UI', sans-serif;">
            <h4 style="margin: 0 0 10px 0; color: #2563eb; font-weight: 600;">
              📡 সেল টাওয়ার লোকেশন
            </h4>
            <p><strong>ঠিকানা:</strong> ${result.address}</p>
            <p><strong>Latitude:</strong> ${result.lat.toFixed(6)}</p>
            <p><strong>Longitude:</strong> ${result.lon.toFixed(6)}</p>
            <p><strong>Accuracy:</strong> ${result.accuracy} মিটার</p>
          </div>
        `)
        .openPopup();

      // Animate map to marker
      mapRef.current.setView([result.lat, result.lon], 16, {
        animate: true,
        duration: 1,
      });

      // Bounce animation
      const markerElement = markerRef.current.getElement();
      if (markerElement) {
        markerElement.style.transition = 'all 800ms ease';
        markerElement.style.transform = 'translateY(-15px)';
        setTimeout(() => {
          if (markerElement) {
            markerElement.style.transform = 'translateY(0)';
          }
        }, 800);
      }
    }

    return () => {
      // Cleanup is handled by React
    };
  }, [result]);

  return (
    <div id="map" className="w-full h-full" />
  );
}
