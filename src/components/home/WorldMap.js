import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup
} from "react-simple-maps";
import './WorldMap.css';

// URL for the TopoJSON data of the world
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

const WorldMap = () => {
  const [activeMarker, setActiveMarker] = useState(null);

  // Marker data - with real-world coordinates
  const markers = [
    {
      id: "toronto",
      name: "Toronto",
      label: "SourcingFalcon Canada",
      coordinates: [-79.3832, 43.6532],
      type: "Global Headquarters",
      color: "#3B82F6", // Blue
      details: "Global operations & client services"
    },
    {
      id: "mumbai",
      name: "Mumbai",
      label: "SourcingFalcon India",
      coordinates: [72.8777, 19.0760],
      type: "Technology Center",
      color: "#8B5CF6", // Purple
      details: "Software & technology solutions"
    },
    {
      id: "vietnam",
      name: "Hanoi",
      label: "SourcingFalcon Vietnam",
      coordinates: [105.8342, 21.0278],
      type: "Manufacturing Hub",
      color: "#E11D48", // Red
      details: "Electronics & textiles manufacturing"
    },
    {
      id: "philippines",
      name: "Manila",
      label: "SourcingFalcon Philippines",
      coordinates: [120.9842, 14.5995],
      type: "Regional Office",
      color: "#F59E0B", // Orange/Amber
      details: "Asia Pacific logistics center"
    }
  ];

  return (
    <section className="world-map-section" id="world-map">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="section-title-services">Global Network</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Strategic locations providing comprehensive solutions worldwide</p>
        </motion.div>

        <motion.div 
          className="map-container"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        >
          <div className="map-background"></div>
          <div className="map-grid"></div>
          
          <div className="rsm-wrapper">
            <ComposableMap
              projection="geoEqualEarth"
              projectionConfig={{
                scale: 280,
                center: [20, 20]
              }}
              style={{
                width: "100%",
                height: "100%"
              }}
            >
              <ZoomableGroup zoom={1} maxZoom={1} center={[0, 0]}>
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill="#3B82F6"
                        stroke="#FFFFFF"
                        strokeWidth={0.5}
                        style={{
                          default: {
                            fill: "#3B82F6",
                            stroke: "#FFFFFF",
                            strokeWidth: 0.5,
                            outline: "none"
                          },
                          hover: {
                            fill: "#60A5FA",
                            stroke: "#FFFFFF",
                            strokeWidth: 0.75,
                            outline: "none"
                          },
                          pressed: {
                            fill: "#2563EB",
                            stroke: "#FFFFFF",
                            strokeWidth: 0.75,
                            outline: "none"
                          }
                        }}
                      />
                    ))
                  }
                </Geographies>

                {markers.map(({ id, coordinates, name, color }) => (
                  <Marker 
                    key={id} 
                    coordinates={coordinates}
                    onMouseEnter={() => setActiveMarker(id)}
                    onMouseLeave={() => setActiveMarker(null)}
                  >
                    <g className="marker-group">
                      <circle r={5} fill={color} stroke="#FFFFFF" strokeWidth={2} />
                      <circle 
                        r={10} 
                        fill={color} 
                        fillOpacity={0.3} 
                        stroke="none" 
                        className="marker-pulse" 
                      />
                    </g>
                    <text
                      textAnchor="middle"
                      y={-12}
                      style={{ 
                        fontFamily: "system-ui, sans-serif", 
                        fontSize: "8px",
                        fontWeight: "bold",
                        fill: "#FFFFFF",
                        textShadow: "0px 0px 2px rgba(0,0,0,0.7)"
                      }}
                    >
                      {name}
                    </text>
                  </Marker>
                ))}
              </ZoomableGroup>
            </ComposableMap>
          </div>

          {/* Tooltips */}
          {markers.map(marker => (
            activeMarker === marker.id && (
              <div 
                key={`tooltip-${marker.id}`}
                className="tooltip-overlay"
              >
                <div className="tooltip-content" style={{ borderColor: marker.color }}>
                  <h4>{marker.label}</h4>
                  <p className="tooltip-type" style={{ color: marker.color }}>{marker.type}</p>
                  <p className="tooltip-details">{marker.details}</p>
                </div>
              </div>
            )
          ))}
          
        </motion.div>

        <motion.div 
          className="map-stats"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, staggerChildren: 0.2 }}
        >
          <motion.div 
            className="stat-item"
            whileHover={{ y: -8 }}
          >
            <div className="stat-number">4</div>
            <div className="stat-label">Global Offices</div>
          </motion.div>
          
          <motion.div 
            className="stat-item"
            whileHover={{ y: -8 }}
          >
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </motion.div>
          
          <motion.div 
            className="stat-item"
            whileHover={{ y: -8 }}
          >
            <div className="stat-number">100+</div>
            <div className="stat-label">Partner Factories</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorldMap;