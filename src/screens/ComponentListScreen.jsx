
import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AssessmentContext';
import { initDB } from '../data/db';
import ImageOverlay from '../components/ImageOverlay';
import { CardContent } from '../components/ui/card';

function ComponentViewerScreen({ navigate }) {
  const { selectedLibrary, quantities, setQuantities } = useContext(AppContext);
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchComponentsAndParts() {
      if (!selectedLibrary) return;
      setLoading(true);
      const db = await initDB();
      // Fetch components for the selected company/library
      const compsResult = await db.query('SELECT * FROM components WHERE machine_id IN (SELECT id FROM machines WHERE company_id = ?)', [selectedLibrary.id]);
      const comps = compsResult.values || [];
      // For each component, fetch its parts
      for (let comp of comps) {
        const partsResult = await db.query('SELECT * FROM parts WHERE component_id = ?', [comp.id]);
        comp.parts = (partsResult.values || []).map(part => {
          // Parse locations if stored as JSON string
          if (typeof part.locations === 'string') {
            try {
              part.locations = JSON.parse(part.locations);
            } catch {
              part.locations = [];
            }
          }
          return part;
        });
      }
      setComponents(comps);
      setLoading(false);
    }
    fetchComponentsAndParts();
  }, [selectedLibrary]);

  return (
    <div>
      <h2>{selectedLibrary?.name}</h2>
      {loading ? (
        <p>Loading components...</p>
      ) : (
        components.map(comp => (
          <div key={comp.id} style={{ margin: '10px 0' }}>
            <h3>{comp.name || comp.part_number}</h3>
            <CardContent>
              <ImageOverlay
                parts={comp.parts}
                imageName={comp.image || `${comp.name || comp.part_number}.png`}
                quantities={quantities}
                onQuantityChange={setQuantities}
              />
            </CardContent>
          </div>
        ))
      )}
    </div>
  );
}

export default ComponentViewerScreen;