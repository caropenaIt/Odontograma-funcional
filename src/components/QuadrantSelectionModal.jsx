import React, { useState } from 'react';
import './QuadrantSelectionModal.css';

const QuadrantSelectionModal = ({ isOpen, onClose, onFinalize, onSkip }) => {
  const [selectedQuadrants, setSelectedQuadrants] = useState([]);

  if (!isOpen) {
    return null;
  }

  const handleCheckboxChange = (quadrant) => {
    setSelectedQuadrants(prev => 
      prev.includes(quadrant) 
        ? prev.filter(q => q !== quadrant) 
        : [...prev, quadrant]
    );
  };

  const handleFinalize = () => {
    onFinalize(selectedQuadrants);
    setSelectedQuadrants([]);
  };

  const handleSkip = () => {
    setSelectedQuadrants([]);
    onSkip();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Seleccione cuadrantes</h2>
        <div className="checkbox-options">
          <label>
            <input
              type="checkbox"
              checked={selectedQuadrants.includes('upperRight')}
              onChange={() => handleCheckboxChange('upperRight')}
            />
            Cuadrante 1 (Superior Izquierdo)
          </label>
          <label>
            <input
              type="checkbox"
              checked={selectedQuadrants.includes('upperLeft')}
              onChange={() => handleCheckboxChange('upperLeft')}
            />
            Cuadrante 2 (Superior Derecho)
          </label>
          <label>
            <input
              type="checkbox"
              checked={selectedQuadrants.includes('lowerLeft')}
              onChange={() => handleCheckboxChange('lowerLeft')}
            />
            Cuadrante 3 (Inferior Derecho)
          </label>
          <label>
            <input
              type="checkbox"
              checked={selectedQuadrants.includes('lowerRight')}
              onChange={() => handleCheckboxChange('lowerRight')}
            />
            Cuadrante 4 (Inferior Izquierdo)
          </label>
        </div>
        <div className="modal-actions">
          <button className="finalize-button" onClick={handleFinalize}>
            Finalizar selección
          </button>
          <button className="skip-button" onClick={handleSkip}>
            Omitir selección
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuadrantSelectionModal;