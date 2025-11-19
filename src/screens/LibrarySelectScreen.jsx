import React, { useContext } from 'react';
import { dataLibrary } from '../data/';
import { AppContext } from '../context/AssessmentContext';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

function LibrarySelectionScreen({ navigate }) {
  const { setSelectedLibrary } = useContext(AppContext);

  const handleSelectLibrary = (library) => {
    setSelectedLibrary(library);
    navigate('components', { library });
  };

  return (
    <div>
      <h2>Select Library</h2>
      {dataLibrary.map(lib => (
        <Card key={lib.id} onClick={() => handleSelectLibrary(lib)}>
          <CardContent>
            <h3>{lib.name}</h3>
            <p>{lib.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
export default LibrarySelectionScreen;