
import React, { useContext, useEffect, useState } from 'react';
import { initDB } from '../data/db';
import { AppContext } from '../context/AssessmentContext';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

function LibrarySelectionScreen({ navigate }) {
  const { setSelectedLibrary } = useContext(AppContext);
  const [libraries, setLibraries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLibraries() {
      setLoading(true);
      const db = await initDB();
      const result = await db.query('SELECT * FROM companies');
      setLibraries(result.values || []);
      setLoading(false);
    }
    fetchLibraries();
  }, []);

  const handleSelectLibrary = (library) => {
    setSelectedLibrary(library);
    navigate('components', { library });
  };

  return (
    <div>
      <h2>Select Library</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        libraries.map(lib => (
          <Button key={lib.id} onClick={() => handleSelectLibrary(lib)}>
            <CardContent>
              <h3>{lib.name}</h3>
              {/* Optionally display description if available */}
              {lib.description && <p>{lib.description}</p>}
            </CardContent>
          </Button>
        ))
      )}
    </div>
  );
}
export default LibrarySelectionScreen;