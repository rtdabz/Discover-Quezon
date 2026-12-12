"use client";

import { useEffect, useRef, useState } from "react";
import { LocateFixed } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { siteConfig } from "@/config/site";

export function QuezonMap() {
  const [tileError, setTileError] = useState(false);
  const [ready, setReady] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [siteConfig.mapCenter.lat, siteConfig.mapCenter.lng],
      zoom: siteConfig.mapCenter.zoom,
      scrollWheelZoom: false,
    });

    const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    tiles.on("load", () => {
      setReady(true);
      const images = containerRef.current?.querySelectorAll<HTMLImageElement>(".leaflet-tile");
      setTileError(Array.from(images ?? []).some((tile) => tile.complete && !tile.naturalWidth));
    });
    tiles.on("tileerror", () => {
      setReady(true);
      setTileError(true);
    });

    const marker = L.circleMarker(
      [siteConfig.mapCenter.lat, siteConfig.mapCenter.lng],
      {
        radius: 9,
        className: "quezon-map-marker",
        fillOpacity: 0.9,
        weight: 2,
      }
    ).addTo(map);

    marker.bindPopup(
      `<div style="font-family: sans-serif; font-size: 13px;">
        <strong>Quezon, Bukidnon</strong><br/>
        <span>Approximate municipal orientation center</span><br/>
        <em style="color: var(--muted-foreground);">Individual site pins pending GPS verification</em>
      </div>`
    );

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="relative isolate">
      <div
        ref={containerRef}
        className="h-[58svh] min-h-80 max-h-[42rem] w-full lg:h-[39rem]"
        aria-label="Interactive OpenStreetMap of Quezon, Bukidnon"
      />
      {!ready && (
        <div role="status" className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-secondary-surface/90">
          <span className="rounded-full bg-surface px-5 py-3 text-sm font-medium text-primary shadow-sm">
            Loading map of Quezon…
          </span>
        </div>
      )}
      <button
        type="button"
        className="absolute top-3 right-3 z-10 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold text-primary shadow-md hover:bg-surface-subtle"
        onClick={() => {
          const { lat, lng, zoom } = siteConfig.mapCenter;
          mapRef.current?.setView([lat, lng], zoom, { animate: false });
        }}
      >
        <LocateFixed className="size-4" /> Recenter
      </button>
      {tileError && (
        <p role="status" className="absolute inset-x-4 bottom-10 z-10 rounded-lg bg-surface p-3 text-sm shadow">
          Some map tiles failed to load. Use the OpenStreetMap link below to view the area.
        </p>
      )}
    </div>
  );
}
