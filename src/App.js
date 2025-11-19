import React from 'react';
import { AppProvider } from './context/AssessmentContext';
import HomeScreen from './screens/HomeScreen';
import NewAssessmentScreen from './screens/NewAssessmentScreen';
import LibrarySelectionScreen from './screens/LibrarySelectScreen';
import ComponentViewerScreen from './screens/ComponentListScreen';
import SummaryScreen from './screens/SummaryScreen';

import './App.css';

function App() {
  const [screen, setScreen] = React.useState('home');

  const [navigationData, setNavigationData] = React.useState({});

  const navigate = (screenName, data = {}) => {
    setNavigationData(data);
    setScreen(screenName);
  };

  return (
    <AppProvider>
      {screen === 'home' && <HomeScreen navigate={navigate} />}
      {screen === 'new' && <NewAssessmentScreen navigate={navigate} />}
      {screen === 'library' && <LibrarySelectionScreen navigate={navigate} />}
      {screen === 'components' && <ComponentViewerScreen navigate={navigate} data={navigationData} />}
      {screen === 'summary' && <SummaryScreen navigate={navigate} data={navigationData} />}
    </AppProvider>
  );
}

export default App;




// import React, { useState } from 'react';
// import { Card, CardContent } from './components/ui/card';
// import { Button } from './components/ui/button';
// import NewAssessmentForm from './components/NewAssessmentForm';
// import ImageOverlay from './components/ImageOverlay';
// import LabourForm from './components/LabourForm';
// import AssessmentSummary from './components/AssessmentSummary';
// import './App.css';

// // Import your data files
// import eaglesValleyData from './data/EagelsValley.json';
// import rupertWinesData from './data/A Rupert wines (franschhoek).json';

// // Organize data by company/project
// const dataLibrary = [
//   {
//     id: 'eagles-valley',
//     name: 'Eagles Valley',
//     data: eaglesValleyData,
//     description: 'Eagles Valley components and assemblies'
//   },
//   {
//     id: 'rupert-wines',
//     name: 'A Rupert Wines (Franschhoek)',
//     data: rupertWinesData,
//     description: 'Rupert Wines equipment'
//   }
// ];

// function App() {
//   const [assessments, setAssessments] = useState([]);
//   const [currentAssessment, setCurrentAssessment] = useState(null);
//   const [showNewAssessmentForm, setShowNewAssessmentForm] = useState(false);
//   const [showLabourForm, setShowLabourForm] = useState(false);
//   const [showSummary, setShowSummary] = useState(false);
//   const [showLibrarySelection, setShowLibrarySelection] = useState(false);
//   const [selectedLibrary, setSelectedLibrary] = useState(null);
//   const [quantities, setQuantities] = useState({});
//   const [labourData, setLabourData] = useState(null);

//   const handleCreateAssessment = (formData) => {
//     const newAssessment = {
//       id: Date.now(),
//       ...formData,
//       components: [],
//       parts: {},
//       labour: null,
//       createdAt: new Date().toISOString()
//     };

//     setCurrentAssessment(newAssessment);
//     setShowNewAssessmentForm(false);
//     setShowLibrarySelection(true);
//     setQuantities({});
//     setLabourData(null);
//     setSelectedLibrary(null);
//   };

//   const handleSelectLibrary = (library) => {
//     setSelectedLibrary(library);
//     setShowLibrarySelection(false);
//     setQuantities({});
//   };

//   const handleBackToLibraries = () => {
//     setShowLibrarySelection(true);
//     setSelectedLibrary(null);
//     setQuantities({});
//   };

//   const handleQuantityChange = (newQuantities) => {
//     setQuantities(newQuantities);
//   };

//   const handleSaveLabour = (labour) => {
//     setLabourData(labour);
//     setShowLabourForm(false);
//   };

//   const handleViewSummary = () => {
//     if (!currentAssessment || !selectedLibrary) return;

//     const allParts = selectedLibrary.data.flatMap(component =>
//       component.parts?.map(part => ({
//         ...part,
//         componentNo: component.componentNo || component.componentId
//       })) || []
//     );

//     const selectedParts = allParts
//       .filter(part => quantities[part.id] && parseInt(quantities[part.id]) > 0)
//       .map(part => ({
//         ...part,
//         quantity: parseInt(quantities[part.id])
//       }));

//     const updatedAssessment = {
//       ...currentAssessment,
//       parts: selectedParts,
//       labour: labourData,
//       libraryName: selectedLibrary.name
//     };

//     setCurrentAssessment(updatedAssessment);
//     setShowSummary(true);
//   };

//   const handleSaveAssessment = () => {
//     if (currentAssessment) {
//       setAssessments([...assessments, currentAssessment]);
//       setCurrentAssessment(null);
//       setSelectedLibrary(null);
//       setShowLibrarySelection(false);
//       setQuantities({});
//       setLabourData(null);
//       setShowSummary(false);
//       alert('Assessment saved successfully!');
//     }
//   };

//   const handleNewAssessment = () => {
//     setCurrentAssessment(null);
//     setSelectedLibrary(null);
//     setShowLibrarySelection(false);
//     setQuantities({});
//     setLabourData(null);
//     setShowSummary(false);
//     setShowNewAssessmentForm(true);
//   };

//   return (
//     <div className="app-container">
//       {/* Header */}
//       <header className="app-header">
//         <div className="header-content">
//           <h1>Technical Assessment System</h1>
//           <Button onClick={handleNewAssessment}>
//             New Assessment
//           </Button>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="app-main">
//         {!currentAssessment ? (
//           // Landing View - Show saved assessments
//           <div className="landing-view">
//             <Card>
//               <CardContent className="p-8">
//                 <h2 className="text-2xl font-bold mb-4">Welcome</h2>
//                 <p className="text-gray-600 mb-6">
//                   Start a new assessment to document parts, labour, and generate reports.
//                 </p>

//                 {assessments.length > 0 && (
//                   <div className="mt-8">
//                     <h3 className="text-xl font-semibold mb-4">Recent Assessments</h3>
//                     <div className="space-y-3">
//                       {assessments.map(assessment => (
//                         <Card key={assessment.id} className="hover:shadow-md transition-shadow">
//                           <CardContent className="p-4">
//                             <div className="flex justify-between items-start">
//                               <div>
//                                 <p className="font-semibold">{assessment.customer}</p>
//                                 <p className="text-sm text-gray-600">{assessment.machine} - {assessment.model}</p>
//                                 <p className="text-xs text-gray-500 mt-1">
//                                   {new Date(assessment.createdAt).toLocaleDateString()}
//                                   {assessment.libraryName && ` • ${assessment.libraryName}`}
//                                 </p>
//                               </div>
//                               <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
//                                 Completed
//                               </span>
//                             </div>
//                           </CardContent>
//                         </Card>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           </div>
//         ) : currentAssessment && showLibrarySelection ? (
//           // Show Library Selection
//           <div className="assessment-view">
//             <Card className="mb-6">
//               <CardContent className="p-6">
//                 <h2 className="text-xl font-bold mb-4">Select Company/Project Data Source</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {dataLibrary.map(library => (
//                     <Card 
//                       key={library.id} 
//                       className="cursor-pointer hover:shadow-lg transition-shadow border-2 border-transparent hover:border-blue-500"
//                       onClick={() => handleSelectLibrary(library)}
//                     >
//                       <CardContent className="p-6">
//                         <h4 className="text-lg font-bold mb-2 text-blue-600">{library.name}</h4>
//                         <p className="text-sm text-gray-600 mb-3">{library.description}</p>
//                         <p className="text-xs text-gray-500">
//                           {library.data.length} component{library.data.length !== 1 ? 's' : ''} available
//                         </p>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         ) : (
//           // Selected Library - Show all components with images vertically
//           <div className="assessment-view">
//             <Button variant="secondary" onClick={handleBackToLibraries} className="mb-4">
//               ← Change Data Source
//             </Button>

//             {selectedLibrary.data.map(component => {
//               const compNo = component.componentNo || component.componentId;
//               return (
//                 <Card key={compNo} className="mb-6">
//                   <CardContent className="p-4">
//                     <h3 className="text-lg font-semibold mb-2">Component: {compNo}</h3>
//                     {component.image && (
//                       <img
//                         src={`/images/${component.image}`} // adjust image path
//                         alt={compNo}
//                         className="w-full mb-3 rounded shadow"
//                       />
//                     )}
//                     {component.parts?.map(part => (
//                       <div key={part.id} className="flex justify-between items-center mb-2">
//                         <span>{part.name}</span>
//                         <input
//                           type="number"
//                           min="0"
//                           value={quantities[part.id] || ''}
//                           onChange={(e) =>
//                             handleQuantityChange({
//                               ...quantities,
//                               [part.id]: e.target.value
//                             })
//                           }
//                           className="border rounded p-1 w-16 text-right"
//                         />
//                       </div>
//                     ))}
//                   </CardContent>
//                 </Card>
//               );
//             })}

//             <div className="action-buttons mb-6">
//               <Button
//                 variant="secondary"
//                 onClick={() => setShowLabourForm(true)}
//               >
//                 {labourData ? 'Edit Labour' : 'Add Labour'}
//               </Button>
//               <Button
//                 onClick={handleViewSummary}
//                 disabled={
//                   Object.keys(quantities).filter(k => quantities[k] > 0).length === 0
//                 }
//               >
//                 View Summary
//               </Button>
//             </div>
//           </div>
//         )}
//       </main>

//       {/* Modals */}
//       {showNewAssessmentForm && (
//         <NewAssessmentForm
//           onClose={() => setShowNewAssessmentForm(false)}
//           onSubmit={handleCreateAssessment}
//         />
//       )}

//       {showLabourForm && (
//         <LabourForm
//           initial={labourData || {}}
//           onClose={() => setShowLabourForm(false)}
//           onSave={handleSaveLabour}
//         />
//       )}

//       {showSummary && currentAssessment && (
//         <AssessmentSummary
//           assessment={currentAssessment}
//           onClose={() => setShowSummary(false)}
//           onSave={handleSaveAssessment}
//         />
//       )}
//     </div>
//   );
// }

// export default App;
