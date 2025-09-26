import{ useState, useEffect } from 'react';
import Tooth from './components/Tooth';
import ToothSelectionModal from './components/ToohSelectionModal'
import DentitionSelector from './components/DentitionSelector';
import TreatmentSelector from './components/TreatmentSelector';
import TreatmentStatusModal from './components/TreatmentStatusModal';
import AreaSelectionModal from './components/AreaSelectionModal';
import MultiToothSelectionModal from './components/MultiToothSelectionModal';
import QuadrantSelectionModal from './components/QuadrantSelectionModal';
import DeleteTreatmentModal from './components/DeleteTreatmentModal';
import logoMarca from './assets/logo-tres.png';
import './App.css';


function App() {
  const [selectedDentition, setSelectedDentition] = useState('seleccionar');
  const [toothStatuses, setToothStatuses] = useState({});
  const [toothTreatments, setToothTreatments] = useState({});
  const [activeTreatment, setActiveTreatment] = useState(null);
  const [activeTreatmentStatusType, setActiveTreatmentStatusType] = useState(null);
  const [isFirstModalOpen, setIsFirstModalOpen] = useState(false);
  const [isSecondModalOpen, setIsSecondModalOpen] = useState(false);
  const [isAreaSelectionModalOpen, setIsAreaSelectionModalOpen] = useState(false);
  const [isMultiToothSelectionModalOpen, setIsMultiToothSelectionModalOpen] = useState(false);
  const [isQuadrantSelectionModalOpen, setIsQuadrantSelectionModalOpen] = useState(false);
  const [toothForModal, setToothForModal] = useState(null);
  const [pendingSelectionDetails, setPendingSelectionDetails] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedForDelete, setSelectedForDelete] = useState([]);
  const [isSelectingArea, setIsSelectingArea] = useState(false);
  const [isSelectingMultipleTeeth, setIsSelectingMultipleTeeth] = useState(false);
  const [selectedTeethGroup, setSelectedTeethGroup] = useState([]);
  const [selectedToothArea, setSelectedToothArea] = useState(null);
  const [groupedTreatments, setGroupedTreatments] = useState({});
  const [tratamientos, setTratamientos] = useState([]);

  // Función para borrar todos los tratamientos
  const handleDeleteTreatments = () => {
    setIsDeleteModalOpen(true);
  };

  const generateToothNumbersByQuadrant = (dentitionType) => {
    const quadrants = {
      upperRight: [],
      upperLeft: [],
      lowerRight: [],
      lowerLeft: [],
    };

    const currentDentition = dentitionType === 'seleccionar' ? 'permanente' : dentitionType;

    if (currentDentition === 'permanente') {
      for (let i = 18; i >= 11; i--) quadrants.upperRight.push(i);
      for (let i = 21; i <= 28; i++) quadrants.upperLeft.push(i);
      for (let i = 48; i >= 41; i--) quadrants.lowerRight.push(i);
      for (let i = 31; i <= 38; i++) quadrants.lowerLeft.push(i);
    } else {
      for (let i = 55; i >= 51; i--) quadrants.upperRight.push(i);
      for (let i = 61; i <= 65; i++) quadrants.upperLeft.push(i);
      for (let i = 85; i >= 81; i--) quadrants.lowerRight.push(i);
      for (let i = 71; i <= 75; i++) quadrants.lowerLeft.push(i);
    }
    return quadrants;
  };

  const currentQuadrants = generateToothNumbersByQuadrant(selectedDentition);

  const handleToothClick = (toothNumber) => {
    if (isSelectingMultipleTeeth) {
      const isAdjacent = selectedTeethGroup.length > 0 &&
        (Math.abs(toothNumber - selectedTeethGroup[selectedTeethGroup.length - 1]) === 1 ||
         Math.abs(toothNumber - selectedTeethGroup[0]) === 1);

      if (selectedTeethGroup.length === 0) {
        setSelectedTeethGroup([toothNumber]);
      } else if (isAdjacent) {
        setSelectedTeethGroup(prev => {
          const newGroup = [...prev, toothNumber].sort((a, b) => a - b);
          return newGroup;
        });
      } else {
        alert('Por favor, selecciona solo dientes adyacentes.');
      }
    } else if (!isSelectingArea) {
      setPendingSelectionDetails(null);
      setActiveTreatment(null);
      setActiveTreatmentStatusType(null);
      setToothForModal(toothNumber);
      setIsFirstModalOpen(true);
    }
  };

  const handleOptionsSelected = (options) => {
    setIsFirstModalOpen(false);

    if (options.selectFullTooth) {
      setPendingSelectionDetails({ toothNumber: toothForModal, selectedOptions: options });
      setIsSecondModalOpen(true);
    } else if (options.selectToothArea) {
      setPendingSelectionDetails({ toothNumber: toothForModal, selectedOptions: options });
      setIsAreaSelectionModalOpen(true);
    } else if (options.selectMoreTeeth) {
      setIsMultiToothSelectionModalOpen(true);
      setIsSelectingMultipleTeeth(true);
      setSelectedTeethGroup([]);
    } else if (options.selectQuadrant) {
      setIsQuadrantSelectionModalOpen(true);
    } else {
      setPendingSelectionDetails(null);
      alert('Por favor, selecciona una opción válida.');
    }
  };

  const handleFinalizeAreaSelection = () => {
    setIsAreaSelectionModalOpen(false);
    setIsSelectingArea(true);
  };

  const handleSkipAreaSelection = () => {
    setIsAreaSelectionModalOpen(false);
    setPendingSelectionDetails(null);
    setIsSelectingArea(false);
    setToothForModal(null);
    alert('Selección de área omitida.');
  };

  const handleMultiToothFinalize = () => {
    if (selectedTeethGroup.length > 0) {
      setPendingSelectionDetails({
        toothNumber: selectedTeethGroup,
        selectedOptions: { selectFullTooth: true }
      });
      setIsMultiToothSelectionModalOpen(false);
      setIsSelectingMultipleTeeth(false);
      setIsSecondModalOpen(true);
    } else {
      alert('Por favor, seleccione al menos un diente.');
    }
  };

  const handleMultiToothSkip = () => {
    setIsMultiToothSelectionModalOpen(false);
    setIsSelectingMultipleTeeth(false);
    setSelectedTeethGroup([]);
  };

  const handleStatusSelected = (statusType) => {
    setActiveTreatmentStatusType(statusType);
    setIsSecondModalOpen(false);
  };

  const handleToothSectionClick = (toothNumber, section) => {
    if (isSelectingArea && pendingSelectionDetails && pendingSelectionDetails.toothNumber === toothNumber) {
      setSelectedToothArea(section);
      setPendingSelectionDetails({
        toothNumber: toothNumber,
        selectedOptions: { selectToothArea: true }
      });
      setIsSecondModalOpen(true);
      setIsSelectingArea(false);
    } else {
      handleToothClick(toothNumber);
    }
  };

  const handleSelectTreatment = (treatmentId) => {
    if (pendingSelectionDetails && activeTreatmentStatusType !== null) {
      const { toothNumber, selectedOptions } = pendingSelectionDetails;
      const finalStatus = activeTreatmentStatusType;
      const currentDate = new Date().toISOString();

      const teethToUpdate = Array.isArray(toothNumber) ? toothNumber : [toothNumber];

      if (teethToUpdate.length > 1) {
        const groupId = `group-${Date.now()}`;
        setGroupedTreatments(prev => ({
          ...prev,
          [groupId]: {
            teeth: teethToUpdate,
            treatment: { type: treatmentId, status: finalStatus, date: currentDate, isFullTooth: true }
          }
        }));

        teethToUpdate.forEach(num => {
          setToothStatuses(prevStatuses => ({
            ...prevStatuses,
            [num]: finalStatus
          }));
          setToothTreatments(prevTreatments => ({
            ...prevTreatments,
            [num]: {
              ...prevTreatments[num],
              type: treatmentId,
              status: finalStatus,
              date: currentDate,
              isFullTooth: true,
              groupId: groupId
            }
          }));
        });

      } else {
        const num = teethToUpdate[0];
        if (selectedOptions.selectFullTooth) {
          setToothStatuses(prevStatuses => ({
            ...prevStatuses,
            [num]: finalStatus
          }));
          setToothTreatments(prevTreatments => ({
            ...prevTreatments,
            [num]: {
              ...prevTreatments[num],
              type: treatmentId,
              status: finalStatus,
              date: currentDate,
              isFullTooth: true
            }
          }));
        } else if (selectedOptions.selectToothArea && selectedToothArea) {
          setToothStatuses(prevStatuses => ({
            ...prevStatuses,
            [num]: {
              ...(prevStatuses[num] || {}),
              [selectedToothArea]: finalStatus
            }
          }));
          setToothTreatments(prevTreatments => ({
            ...prevTreatments,
            [num]: {
              ...prevTreatments[num],
              sections: {
                ...(prevTreatments[num]?.sections || {}),
                [selectedToothArea]: {
                  type: treatmentId,
                  status: finalStatus,
                  date: currentDate
                }
              },
              isFullTooth: false
            }
          }));
        }
      }

      setActiveTreatment(treatmentId);
      setPendingSelectionDetails(null);
      setSelectedToothArea(null);
      setSelectedTeethGroup([]);
      setIsSecondModalOpen(false);

    } else {
      setActiveTreatment(prevTreatment => prevTreatment === treatmentId ? null : treatmentId);
      setActiveTreatmentStatusType(null);
      alert('Por favor, haz clic en un diente y sigue los pasos de los pop-ups primero para aplicar un tratamiento.');
    }
  };

  const handleFinalizeQuadrantSelection = (selectedQuads) => {
    setIsQuadrantSelectionModalOpen(false);
    if (selectedQuads.length > 0) {
      let teethToSelect = [];
      const quadrants = generateToothNumbersByQuadrant(selectedDentition);

      selectedQuads.forEach(quadrantKey => {
        teethToSelect = teethToSelect.concat(quadrants[quadrantKey]);
      });

      setPendingSelectionDetails({
        toothNumber: teethToSelect,
        selectedOptions: { selectFullTooth: true }
      });
      setIsSecondModalOpen(true);
    }
  };

  const handleSkipQuadrantSelection = () => {
    setIsQuadrantSelectionModalOpen(false);
  };

  const handleDeleteSelectedTreatments = () => {
    let newToothTreatments = { ...toothTreatments };
    let newToothStatuses = { ...toothStatuses };

    selectedForDelete.forEach(key => {
      const [toothNumber, area] = key.split('-');
      if (area) {
        // Eliminar solo el área
        if (newToothTreatments[toothNumber]?.sections) {
          delete newToothTreatments[toothNumber].sections[area];
          if (Object.keys(newToothTreatments[toothNumber].sections).length === 0) {
            delete newToothTreatments[toothNumber].sections;
          }
        }
        if (newToothStatuses[toothNumber]?.[area]) {
          delete newToothStatuses[toothNumber][area];
        }
      } else {
        // Eliminar todo el tratamiento del diente
        delete newToothTreatments[toothNumber];
        delete newToothStatuses[toothNumber];
      }
    });

    setToothTreatments(newToothTreatments);
    setToothStatuses(newToothStatuses);
    setIsDeleteModalOpen(false);
    setSelectedForDelete([]);
  };

  return (
    <div className="odontogram-container">
      <div className="odontogram-header">
        <h1>Odontograma</h1>
        <div className="legend">
          <div className="legend-item">
            <span className="color-box blue"></span>Diagnóstico
          </div>
          <div className="legend-item">
            <span className="color-box green"></span>Trabajo realizado
          </div>
          <div className="legend-item">
            <span className="color-box red"></span>Trabajo pendiente
          </div>
        </div>
        <DentitionSelector
          selectedDentition={selectedDentition}
          onSelectDentition={setSelectedDentition}
          onDeleteTreatments={handleDeleteTreatments}
        />
        <DeleteTreatmentModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          toothTreatments={toothTreatments}
          onDeleteSelected={handleDeleteSelectedTreatments}
          selectedForDelete={selectedForDelete}
          setSelectedForDelete={setSelectedForDelete}
        />
      </div>

      <div className="quadrant-grid">
        <p className='quadrant-name'>Cuadrante 1</p>
        <div className="quadrant upper-right-quadrant">
          {currentQuadrants.upperRight.map((number) => (
            <Tooth
              key={number}
              number={number}
              status={toothStatuses[number] || {}}
              treatment={toothTreatments[number] ? { ...toothTreatments[number] } : null}
              selectedDentition={selectedDentition}
              onClick={() => handleToothClick(number)}
              onSectionClick={(section) => handleToothSectionClick(number, section)}
              isSelectingArea={isSelectingArea && toothForModal === number}
              isFirstInGroup={isSelectingMultipleTeeth && selectedTeethGroup.length > 0 && number === selectedTeethGroup.sort((a, b) => a - b)[0]}
              isLastInGroup={isSelectingMultipleTeeth && selectedTeethGroup.length > 0 && number === selectedTeethGroup.sort((a, b) => a - b)[selectedTeethGroup.length - 1]}
              isMiddleInGroup={isSelectingMultipleTeeth && selectedTeethGroup.includes(number) && !(number === selectedTeethGroup.sort((a, b) => a - b)[0] || number === selectedTeethGroup.sort((a, b) => a - b)[selectedTeethGroup.length - 1])}
              isPermanentlyGrouped={!!(toothTreatments?.[number]?.groupId)}
              isSelectedInGroup={isSelectingMultipleTeeth && selectedTeethGroup.includes(number)}
            />
          ))}
        </div>
            <p className='quadrant-name'>Cuadrante 2</p>
        <div className="quadrant upper-left-quadrant">
          
          {currentQuadrants.upperLeft.map((number) => (
            <Tooth
              key={number}
              number={number}
              status={toothStatuses[number] || {}}
              treatment={toothTreatments[number] ? { ...toothTreatments[number] } : null}
              selectedDentition={selectedDentition}
              onClick={() => handleToothClick(number)}
              onSectionClick={(section) => handleToothSectionClick(number, section)}
              isSelectingArea={isSelectingArea && toothForModal === number}
              isFirstInGroup={isSelectingMultipleTeeth && selectedTeethGroup.length > 0 && number === selectedTeethGroup.sort((a, b) => a - b)[0]}
              isLastInGroup={isSelectingMultipleTeeth && selectedTeethGroup.length > 0 && number === selectedTeethGroup.sort((a, b) => a - b)[selectedTeethGroup.length - 1]}
              isMiddleInGroup={isSelectingMultipleTeeth && selectedTeethGroup.includes(number) && !(number === selectedTeethGroup.sort((a, b) => a - b)[0] || number === selectedTeethGroup.sort((a, b) => a - b)[selectedTeethGroup.length - 1])}
              isPermanentlyGrouped={!!(toothTreatments?.[number]?.groupId)}
              isSelectedInGroup={isSelectingMultipleTeeth && selectedTeethGroup.includes(number)}
            />
          ))}
        </div>
          <p className='quadrant-name'>Cuadrante 4</p>
        <div className="quadrant lower-right-quadrant">
          
          {currentQuadrants.lowerRight.map((number) => (
            <Tooth
              key={number}
              number={number}
              status={toothStatuses[number] || {}}
              treatment={toothTreatments[number] ? { ...toothTreatments[number] } : null}
              selectedDentition={selectedDentition}
              onClick={() => handleToothClick(number)}
              onSectionClick={(section) => handleToothSectionClick(number, section)}
              isSelectingArea={isSelectingArea && toothForModal === number}
              isFirstInGroup={isSelectingMultipleTeeth && selectedTeethGroup.length > 0 && number === selectedTeethGroup.sort((a, b) => a - b)[0]}
              isLastInGroup={isSelectingMultipleTeeth && selectedTeethGroup.length > 0 && number === selectedTeethGroup.sort((a, b) => a - b)[selectedTeethGroup.length - 1]}
              isMiddleInGroup={isSelectingMultipleTeeth && selectedTeethGroup.includes(number) && !(number === selectedTeethGroup.sort((a, b) => a - b)[0] || number === selectedTeethGroup.sort((a, b) => a - b)[selectedTeethGroup.length - 1])}
              isPermanentlyGrouped={!!(toothTreatments?.[number]?.groupId)}
              isSelectedInGroup={isSelectingMultipleTeeth && selectedTeethGroup.includes(number)}
            />
          ))}
        </div>
            <p className='quadrant-name'>Cuadrante 3</p>
        <div className="quadrant lower-left-quadrant">
          
          {currentQuadrants.lowerLeft.map((number) => (
            <Tooth
              key={number}
              number={number}
              status={toothStatuses[number] || {}}
              treatment={toothTreatments[number] ? { ...toothTreatments[number] } : null}
              selectedDentition={selectedDentition}
              onClick={() => handleToothClick(number)}
              onSectionClick={(section) => handleToothSectionClick(number, section)}
              isSelectingArea={isSelectingArea && toothForModal === number}
              isFirstInGroup={isSelectingMultipleTeeth && selectedTeethGroup.length > 0 && number === selectedTeethGroup.sort((a, b) => a - b)[0]}
              isLastInGroup={isSelectingMultipleTeeth && selectedTeethGroup.length > 0 && number === selectedTeethGroup.sort((a, b) => a - b)[selectedTeethGroup.length - 1]}
              isMiddleInGroup={isSelectingMultipleTeeth && selectedTeethGroup.includes(number) && !(number === selectedTeethGroup.sort((a, b) => a - b)[0] || number === selectedTeethGroup.sort((a, b) => a - b)[selectedTeethGroup.length - 1])}
              isPermanentlyGrouped={!!(toothTreatments?.[number]?.groupId)}
              isSelectedInGroup={isSelectingMultipleTeeth && selectedTeethGroup.includes(number)}
            />
          ))}
        </div>
      </div>

      <TreatmentSelector
        activeTreatment={activeTreatment}
        activeTreatmentStatusType={activeTreatmentStatusType}
        onSelectTreatment={handleSelectTreatment}
      />

      <ToothSelectionModal
        isOpen={isFirstModalOpen}
        onClose={() => setIsFirstModalOpen(false)}
        onSelectOptions={handleOptionsSelected}
        selectedToothNumber={toothForModal}
      />

      <TreatmentStatusModal
        isOpen={isSecondModalOpen}
        onClose={() => setIsSecondModalOpen(false)}
        onSelectStatus={handleStatusSelected}
      />

      <AreaSelectionModal
        isOpen={isAreaSelectionModalOpen}
        onFinalize={handleFinalizeAreaSelection}
        onSkip={handleSkipAreaSelection}
      />

      <MultiToothSelectionModal
        isOpen={isMultiToothSelectionModalOpen}
        onFinalize={handleMultiToothFinalize}
        onSkip={handleMultiToothSkip}
      />

      <QuadrantSelectionModal
        isOpen={isQuadrantSelectionModalOpen}
        onClose={() => setIsQuadrantSelectionModalOpen(false)}
        onFinalize={handleFinalizeQuadrantSelection}
        onSkip={handleSkipQuadrantSelection}
      />
<footer>
  <img src={logoMarca} className="logoMarca" alt="Mi logo" />
  <p>Componente creado por <a href="https://www.linkedin.com/in/carolina-pena-astigarraga/" target='blank'>Carolina Alejandra Pena Astigarraga</a> para <a href="https://www.linkedin.com/company/makisan-tech/" target='blank'>MakiSan Tech</a>. 2025</p>
</footer>
    </div>
    
  );

}

export default App;