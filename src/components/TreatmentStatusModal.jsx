import React, { useState, useEffect } from 'react';
import './TreatmentStatusModal.css';
import flecha from '../assets/clickBlue.svg';

const TreatmentStatusModal = ({ isOpen, onClose, onSelectStatus }) => {
  const [selectedStatus, setSelectedStatus] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedStatus(null);
    }
  }, [isOpen]);

  const handleStatusChange = (statusType) => {
    setSelectedStatus(prevStatus => prevStatus === statusType ? null : statusType);
  };

  const handleConfirm = () => {
    onSelectStatus(selectedStatus);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Seleccione el tipo de trabajo:</h2>
        <div className="modal-options">
          <label>
            <input
              type="checkbox"
              checked={selectedStatus === 'realizado'}
              onChange={() => handleStatusChange('realizado')}
            />
            Trabajo realizado
          </label>
          <label>
            <input
              type="checkbox"
              checked={selectedStatus === 'pendiente'}
              onChange={() => handleStatusChange('pendiente')}
            />
            Trabajo pendiente
          </label>
        <label>
            <input
              type="checkbox"
              checked={selectedStatus === 'diagnóstico'}
              onChange={() => handleStatusChange('diagnóstico')}
            />
            Diagnóstico
          </label>
        </div>
        <div className='text'>
        <p className="treatment-hint">Seleccione un tratamiento haciendo click en los botones circulares de abajo</p>
        <img src={flecha} alt="flecha azul" className='flechaAzul'/>
        </div>
        <div className="modal-actions">
          <button onClick={handleConfirm}>Finalizar selección</button>
          <button onClick={onClose}>Omitir selección</button>
        </div>
      </div>
    </div>
  );
};

export default TreatmentStatusModal;