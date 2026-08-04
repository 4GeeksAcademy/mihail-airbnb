"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { LayerGroup, LatLngExpression, Map } from "leaflet";

import type { Listing } from "@/types/listing";

type MapPlaceholderProps = {
  listings: Listing[];
  onSelectListing?: (listingId: string) => void;
};

const DEFAULT_CENTER: LatLngExpression = [25.7907, -80.13];

export const MapPlaceholder = ({ listings, onSelectListing }: MapPlaceholderProps) => {
  const mapRef = useRef<Map | null>(null);
  const markersRef = useRef<LayerGroup | null>(null);
  const mapRootRef = useRef<HTMLDivElement | null>(null);
  const leafletModuleRef = useRef<typeof import("leaflet") | null>(null);

  useEffect(() => {
    if (!mapRootRef.current || mapRef.current) return;

    let isMounted = true;

    const initializeMap = async () => {
      const L = await import("leaflet");
      if (!isMounted || !mapRootRef.current || mapRef.current) return;

      leafletModuleRef.current = L;

      // Next.js does not bundle Leaflet marker assets automatically.
      delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapRootRef.current, { zoomControl: true }).setView(DEFAULT_CENTER, 6);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      const markersLayer = L.layerGroup().addTo(map);
      mapRef.current = map;
      markersRef.current = markersLayer;
    };

    void initializeMap();

    return () => {
      isMounted = false;
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = null;
      leafletModuleRef.current = null;
    };
  }, []);

  useEffect(() => {
    const L = leafletModuleRef.current;
    if (!L || !mapRef.current || !markersRef.current) return;

    markersRef.current.clearLayers();

    const markers = listings
      .filter((listing) => listing.coordinates)
      .map((listing) => {
        const marker = L.marker([listing.coordinates.lat, listing.coordinates.lng]);
        marker.bindPopup(
          `<strong>${listing.title}</strong><br/>${listing.location}<br/>$${listing.pricePerNight} / night`,
        );
        marker.on("click", () => onSelectListing?.(listing.id));
        marker.addTo(markersRef.current as LayerGroup);
        return marker;
      });

    if (markers.length === 0) {
      mapRef.current.setView(DEFAULT_CENTER, 5);
      return;
    }

    const group = L.featureGroup(markers);
    mapRef.current.fitBounds(group.getBounds().pad(0.2));
  }, [listings, onSelectListing]);

  return (
    <div className="h-64 overflow-hidden rounded-2xl border border-zinc-300 bg-zinc-200/40 md:h-[calc(100vh-10rem)] md:sticky md:top-24">
      <div ref={mapRootRef} className="h-full w-full" aria-label="Listings map" />
    </div>
  );
};
