import React, { useContext } from 'react';
import { AppContext } from '../context/AssessmentContext'; 
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

function HomeScreen({ navigate }) {
  const { assessments } = useContext(AppContext); 


  return (
    <div className="app-container">
      <h1>Technical Assessment System</h1>
      <Button onClick={() => navigate('new')}>New Assessment</Button>
      {assessments?.length > 0 && (
        <div>
          <h2>Recent Assessments</h2>
          {assessments.map(a => (
            <Card key={a.id}>
              <CardContent>
                <p>{a.customer}</p>
                <p>{a.machine} - {a.model}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default HomeScreen;
