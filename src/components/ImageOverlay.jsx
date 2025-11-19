import React, { useState } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import '../styles/ImageOverlay.css';
import Modal from './ui/modal';

const ImageOverlay = ({ parts, hoveredComponent, imageName, quantities = {}, onQuantityChange }) => {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const handleBoxClick = (part) => {
    setSelectedComponent(selectedComponent?.id === part.id ? null : part);
  };

  return (
    <div className="image-overlay-container" style={{ width: '100%', height: '80vh', position: 'relative' }}>
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        centerOnInit={true}
        wheel={{ step: 0.1 }}
        pinch={{ step: 5 }}
      >
        <TransformComponent>
          <div className="image-wrapper" style={{ position: 'relative', width: '100%', height: '100%' }}>
            <img
              src={`/${imageName || 'page2_fullpage.png'}`}
              alt="Assembly"
              style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
            />

            {/* SVG overlay scaled to image container */}
            <svg 
              className="overlay-svg"
              viewBox="0 0 2339 1653"
              preserveAspectRatio="xMidYMid meet"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            >
              {parts.map((part) => (
                part.locations?.map((location, locIndex) => (
                  <g 
                    key={`${part.id}-${locIndex}`}
                    className={`bbox-group ${hoveredComponent === part.id ? 'hovered' : ''} ${selectedComponent?.id === part.id ? 'selected' : ''}`}
                    onClick={() => handleBoxClick(part)}
                  >
                    <rect
                      className="bbox-rect"
                      x={location.bbox_x}
                      y={location.bbox_y}
                      width={location.bbox_width}
                      height={location.bbox_height}
                      style={{ cursor: 'pointer', fill: 'rgba(255,0,0,0.2)', stroke: 'red', strokeWidth: 2 }}
                    />
                  </g>
                ))
              ))}
            </svg>
          </div>
        </TransformComponent>
      </TransformWrapper>

      <Modal
        item={selectedComponent}
        value={selectedComponent ? quantities[selectedComponent.id] : ''}
        onCancel={() => setSelectedComponent(null)}
        onSave={(val) => {
          if (!selectedComponent) return;
          if (typeof onQuantityChange === 'function') {
            onQuantityChange({ ...quantities, [selectedComponent.id]: val });
          }
          setSelectedComponent(null);
        }}
        inline={true}
      />
    </div>
  );
};

export default ImageOverlay;
