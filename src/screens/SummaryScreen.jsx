import React, { useContext } from 'react';
import { AppContext } from '../context/AssessmentContext';
import { Button } from '../components/ui/button';

function SummaryScreen({ navigate }) {
  const { currentAssessment, assessments, setAssessments, setCurrentAssessment } = useContext(AppContext);

  const handleSave = () => {
    setAssessments([...assessments, currentAssessment]);
    setCurrentAssessment(null);
    navigate('home');
  };

  return (
    <div>
      <h2>Summary</h2>
      <pre>{JSON.stringify(currentAssessment, null, 2)}</pre>
      <Button onClick={handleSave}>Save Assessment</Button>
    </div>
  );
}
export default SummaryScreen;
