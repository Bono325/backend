import { useState, useEffect }from 'react';
import { Capacitor } from '@capacitor/core';
import { AppProvider } from './context/AssessmentContext';
import HomeScreen from './screens/HomeScreen';
import NewAssessmentScreen from './screens/NewAssessmentScreen';
import LibrarySelectionScreen from './screens/LibrarySelectScreen';
import ComponentViewerScreen from './screens/ComponentListScreen';
import SummaryScreen from './screens/SummaryScreen';
import { initDB } from './data/db';
import { initWebSQLite } from './webInit';
import './App.css';

function App() {
  const [screen, setScreen] = useState('home');

  const [navigationData, setNavigationData] = useState({});

  const navigate = (screenName, data = {}) => {
    setNavigationData(data);
    setScreen(screenName);
  };

  return (
    <AppProvider>
      {screen === 'home' && <HomeScreen navigate={navigate}/>}
      {screen === 'new' && <NewAssessmentScreen navigate={navigate} />}
      {screen === 'library' && <LibrarySelectionScreen navigate={navigate} />}
      {screen === 'components' && <ComponentViewerScreen navigate={navigate} data={navigationData} />}
      {screen === 'summary' && <SummaryScreen navigate={navigate} data={navigationData} />}
    </AppProvider>
  );
}

export default App;