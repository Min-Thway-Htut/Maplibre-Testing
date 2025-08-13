import React, { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const MapLibreComponent: React.FC = () => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<maplibregl.Map | null>(null);

    useEffect(() => {
        if (mapContainer.current && !mapInstance.current) {
            mapInstance.current = new maplibregl.Map({
                container: mapContainer.current,
                style: "https://api.maptiler.com/maps/hybrid/style.json?key=cF0hpIzI5wzFJ9n1bvci",
                center: [13.4050, 52.5200],
                zoom: 10,
            });
        }

        return () => {
            if (mapInstance.current) {
                mapInstance.current.remove();
                mapInstance.current = null;
            }
        }
    }, []);

    return (
        <div ref={mapContainer}
          style={{
        width: "100vh",
        height: "90vh",
        margin: "20px auto 20px auto",
        display: "block",
      }}
        >

        </div>
    )
}

export default MapLibreComponent;