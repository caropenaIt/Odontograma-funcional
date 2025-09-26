import React, { useState, useEffect } from 'react';
import './ToothSelectionModal.css'; // Crear este archivo CSS

const ToothSelectionModal = ({ isOpen, onClose, onSelectOptions, selectedToothNumber }) => {
  const [options, setOptions] = useState({
    selectFullTooth: false,
    selectToothArea: false,
    selectMoreTeeth: false,
    selectQuadrant: false,
  });

  const handleCheckboxChange = (optionName) => {
    setOptions({
      selectFullTooth: false,
      selectToothArea: false,
      selectMoreTeeth: false,
      selectQuadrant: false,
      [optionName]: true,
    });
  };

  const handleProceed = () => {
    onSelectOptions(options);
    onClose();
    setOptions({
      selectFullTooth: false,
      selectToothArea: false,
      selectMoreTeeth: false,
      selectQuadrant: false,
    });
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Diente {selectedToothNumber}</h2>
        <div className="modal-options">
          <label>
            <input
              type="checkbox"
              checked={options.selectFullTooth}
              onChange={() => handleCheckboxChange('selectFullTooth')}
            />
            Seleccionar diente completo
          </label>
          <label>
            <input
              type="checkbox"
              checked={options.selectToothArea}
              onChange={() => handleCheckboxChange('selectToothArea')}
            />
            Seleccionar un área del diente
          </label>
          <label>
            <input
              type="checkbox"
              checked={options.selectMoreTeeth}
              onChange={() => handleCheckboxChange('selectMoreTeeth')}
            />
            Seleccionar más dientes
          </label>
          <label>
            <input
              type="checkbox"
              checked={options.selectQuadrant}
              onChange={() => handleCheckboxChange('selectQuadrant')}
            />
            Seleccionar cuadrantes
          </label>
        </div>
        <div className="modal-actions">
          <button onClick={handleProceed}>Proceder</button>
          <button onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
};



export default ToothSelectionModal;