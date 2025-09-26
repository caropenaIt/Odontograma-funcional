import React from 'react';
import './TreatmentDetailsModal.css';

const TreatmentDetailsModal = ({ isOpen, onClose, treatment }) => {
  if (!isOpen) return null;

  const getSectionName = (section) => {
    const sectionNames = {
      'top': 'Superior',
      'right': 'Derecho',
      'bottom': 'Inferior',
      'left': 'Izquierdo',
      'center': 'Completo'
    };
    return sectionNames[section] || section;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>&times;</button>
        <h3>Detalles del Tratamiento</h3>
        <div className="treatment-details">
          <p><strong>Diente:</strong> {treatment.toothNumber}</p>
          <p><strong>Área:</strong> {getSectionName(treatment.section)}</p>
          <p><strong>Tipo de Tratamiento:</strong> {treatment.type}</p>
          <p className="status-display">
            <strong>Estado:</strong>{' '}
            <span className={`status-badge status-${(treatment.status || '').toLowerCase().replace(/\s+/g, '-')}`}>
              {treatment.statusName || treatment.status || 'Sin estado'}
            </span>
          </p>
          <p><strong>Fecha:</strong> {treatment.date || 'No especificada'}</p>
          <p><strong>Notas:</strong> {treatment.notes || 'Sin notas adicionales'}</p>
          {treatment.isFullTooth && (
            <p className="full-tooth-notice">
              <em>Este tratamiento se aplica a todo el diente.</em>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TreatmentDetailsModal;
