import React, { useEffect, useRef } from 'react';
import maplibregl, { LngLatBounds } from 'maplibre-gl';

const MapWithoutMGRS: React.FC = () => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    const map = new maplibregl.Map({
      container: mapContainer.current as HTMLDivElement,
      style: "https://api.maptiler.com/maps/hybrid/style.json?key=cF0hpIzI5wzFJ9n1bvci",
      center: [96.137044, 20.4315],
      zoom: 8,
    });

    mapRef.current = map;

    const updateROI = () => {
        if (!mapRef.current) return;

        const bounds = mapRef.current.getBounds();
        const roi = {
         minLat: bounds.getSouth(),
         minLng: bounds.getWest(),
         maxLat: bounds.getNorth(),
         maxLng: bounds.getEast(),
        };
        console.log("Region of Interest (ROI):", roi);
    }

    updateROI();

    map.on('moveend', updateROI);
    map.on('zoomend', updateROI);

    return () => {
      map.remove();
    };
  }, []);

  return <div ref={mapContainer} style={{ width: '100%', height: '600px' }} />;
};

export default MapWithoutMGRS;
