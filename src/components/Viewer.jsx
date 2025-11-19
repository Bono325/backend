import React, { useState } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";


export default function App() {
  const [selectedPart, setSelectedPart] = useState(null);
  const [quantities, setQuantities] = useState({});

  const handleQuantityChange = (id, value) => {
    setQuantities({ ...quantities, [id]: value });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">Needle Bar Assembly Viewer</h1>

      <div className="w-full max-w-5xl h-[70vh] bg-white rounded-2xl shadow overflow-hidden relative">
        <TransformWrapper>
          <TransformComponent>
            <div className="relative">
              <img src="/page44_fullpage.png" alt="Technical drawing" className="w-full h-auto" />
              {partData.map((part) => (
                <button
                  key={part.id}
                  onClick={() => setSelectedPart(part)}
                  className="absolute bg-blue-600 text-white text-xs rounded-full px-2 py-1 hover:bg-blue-700"
                  style={{ left: `${part.x}%`, top: `${part.y}%` }}
                >
                  {part.id}
                </button>
              ))}
            </div>
          </TransformComponent>
        </TransformWrapper>
      </div>

      {/* Modal for part info */}
      {selectedPart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardContent className="p-4">
              <h2 className="text-lg font-semibold mb-2">{selectedPart.name}</h2>
              <p className="text-sm text-gray-600 mb-1">{selectedPart.english}</p>
              <p className="text-sm mb-4">{selectedPart.details}</p>
              <div className="flex items-center mb-4">
                <label className="mr-2">Quantity:</label>
                <input
                  type="number"
                  min="0"
                  value={quantities[selectedPart.id] || ''}
                  onChange={(e) => handleQuantityChange(selectedPart.id, e.target.value)}
                  className="border rounded px-2 py-1 w-20"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="secondary" onClick={() => setSelectedPart(null)}>Close</Button>
                <Button onClick={() => setSelectedPart(null)}>Save</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
