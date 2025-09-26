import React from 'react';
import './MultiToothSelectionModal.css';

const MultiToothSelectionModal = ({ isOpen, onFinalize, onSkip }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Seleccione más dientes</h2>
        <p>Haga clic sobre el número de cada diente que desee añadir a la selección. Solo se pueden seleccionar dientes adyacentes.</p>
        <div className="modal-actions">
          <button className="finalize-button" onClick={onFinalize}>
            Finalizar selección
          </button>
          <button className="skip-button" onClick={onSkip}>
            Omitir selección
          </button>
        </div>
      </div>
    </div>
  );
};

export default MultiToothSelectionModal;