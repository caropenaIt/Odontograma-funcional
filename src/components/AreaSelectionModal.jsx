import React from 'react';
import './AreaSelectionModal.css';

const AreaSelectionModal = ({ isOpen, onClose, onFinalize, onSkip }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Seleccionar Áreas</h2>
        <p>Seleccione una o más áreas haciendo click sobre el círculo con cuadrantes.</p>
        <div className="modal-buttons">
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

export default AreaSelectionModal;