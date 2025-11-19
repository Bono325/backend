import React, { useContext } from 'react';
import { AppContext } from '../context/AssessmentContext';
import ImageOverlay from '../components/ImageOverlay';
import LabourForm from '../components/LabourForm';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

function ComponentViewerScreen({ navigate, data }) {
  const { selectedLibrary, selectedComponent, setSelectedComponent, quantities, setQuantities, labourData, setLabourData } = useContext(AppContext);

  const handleSelectComponent = (component) => {
    setSelectedComponent(component);
    setQuantities({});
  };

  const handleViewSummary = () => navigate('summary');

  return (
    <div>
      <h2>{selectedLibrary?.name}</h2>
      <div>
        {selectedLibrary?.data.map(comp => (
          <Button key={comp.componentNo} onClick={() => handleSelectComponent(comp)}>{comp.componentNo}</Button>
        ))}
      </div>
      {selectedComponent && (
        <Card>
          <CardContent>
            <h3>{selectedComponent.componentNo}</h3>
            <ImageOverlay component={selectedComponent} quantities={quantities} onQuantityChange={setQuantities} />
            <Button onClick={() => setLabourData({})}>Add/Edit Labour</Button>
            <Button onClick={handleViewSummary}>View Summary</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
export default ComponentViewerScreen;