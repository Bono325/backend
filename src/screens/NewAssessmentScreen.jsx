import React, { useContext } from 'react';
import NewAssessmentForm from '../components/NewAssessmentForm';
import { AppContext } from '../context/AssessmentContext';

function NewAssessmentScreen({ navigate }) {
  const { setCurrentAssessment, setSelectedLibrary, setSelectedComponent, setQuantities, setLabourData } = useContext(AppContext);

  const handleSubmit = (formData) => {
    setCurrentAssessment({ ...formData, parts: [], labour: null });
    setSelectedLibrary(null);
    setSelectedComponent(null); 
    setQuantities({});
    setLabourData(null);
    navigate('library');
  };

  return <NewAssessmentForm onSubmit={handleSubmit} onClose={() => navigate('home')} />;
}
export default NewAssessmentScreen;