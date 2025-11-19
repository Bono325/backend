// import React, { createContext, useState } from 'react';
// const AppContext = createContext();

// export function AppProvider({ children }) {
//   const [currentAssessment, setCurrentAssessment] = useState(null);
//   const [currentScreen, setCurrentScreen] = useState("home");
//   const [selectedLibrary, setSelectedLibrary] = useState(null);

//   return (
//     <AppContext.Provider
//       value={{
//         currentAssessment,
//         setCurrentAssessment,
//         currentScreen,
//         setCurrentScreen,
//         selectedLibrary,
//         setSelectedLibrary,
//       }}
//     >
//       {children}
//     </AppContext.Provider>
//   );
// }
// export default AppContext;
import React, { createContext, useState } from 'react';
export const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentAssessment, setCurrentAssessment] = useState(null);
  const [currentScreen, setCurrentScreen] = useState("home");
  const [selectedLibrary, setSelectedLibrary] = useState(null);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [assessments, setAssessments] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [labourData, setLabourData] = useState(null);

  return (
    <AppContext.Provider
      value={{
        currentAssessment,
        setCurrentAssessment,
        currentScreen,
        setCurrentScreen,
        selectedLibrary,
        setSelectedLibrary,
        selectedComponent,
        setSelectedComponent,
        assessments,
        setAssessments,
        quantities,
        setQuantities,
        labourData,
        setLabourData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
