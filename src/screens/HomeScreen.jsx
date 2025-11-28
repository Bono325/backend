import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AssessmentContext'; 
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { syncFromCloud } from '../util/sync'

function HomeScreen({ navigate }) {
  const { assessments } = useContext(AppContext);

  const [progress, setProgress] = useState(0);
  const [total, setTotal] = useState(1);
  const [isSyncing, setIsSyncing] = useState(false);

  const doSync = async () => {
    setIsSyncing(true);
    try {
      await syncFromCloud(setProgress, setTotal);
      alert("Sync complete!");
    } catch (e) {
      alert("Sync failed: " + (e?.message || e));
    }
    setIsSyncing(false);
  };

  return (
    <div className="app-container">
      <div>
        <button onClick={doSync} disabled={isSyncing}>
          {isSyncing ? 'Syncing...' : 'Sync Now'}
        </button>
        {isSyncing && <span style={{ marginLeft: 10 }}>🔄</span>}
      </div>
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
      <div style={{ marginTop: 10, height: 20, width: "100%", background: "#ccc" }}>
        <div style={{
          width: `${(progress / total) * 100}%`,
          height: "100%",
          background: "green"
        }} />
      </div>
      <p>{progress} / {total}</p>
    </div>
  );
}

export default HomeScreen;
