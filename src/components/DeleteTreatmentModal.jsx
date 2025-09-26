import React from 'react';
import './DeleteTreatmentModal.css';

const AREA_LABELS = {
  center: 'Oclusal',
  top: 'Vestibular',
  bottom: 'Lingual',
  left: 'Mesial',
  right: 'Distal'
};

const STATUS_LABELS = {
  diagnostico: 'Diagnóstico',
  pendiente: 'Trabajo pendiente',
  realizado: 'Trabajo realizado'
};

const DeleteTreatmentModal = ({
  isOpen,
  onClose,
  toothTreatments,
  onDeleteSelected,
  selectedForDelete,
  setSelectedForDelete
}) => {
  if (!isOpen) return null;

  const handleCheckboxChange = (toothNumber, area) => {
    const key = area ? `${toothNumber}-${area}` : `${toothNumber}`;
    if (selectedForDelete.includes(key)) {
      setSelectedForDelete(selectedForDelete.filter(k => k !== key));
    } else {
      setSelectedForDelete([...selectedForDelete, key]);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content-del">
        <h2 className="modal-title">
          Elige qué tratamientos de dientes/áreas deseas eliminar
        </h2>
        <ul className="delete-treatment-modal-list">
          {Object.entries(toothTreatments).map(([toothNumber, treatment]) => (
            <li key={toothNumber} className="list-item">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={selectedForDelete.includes(`${toothNumber}`)}
                  onChange={() => handleCheckboxChange(toothNumber)}
                  className="delete-checkbox"
                />
                <strong>Diente:</strong> {toothNumber} {treatment.isFullTooth ? '(Completo)' : ''} 
                <strong>Tratamiento:</strong> {treatment.type}<strong>Estado:</strong> {STATUS_LABELS[treatment.status] || treatment.status}
              </label>
              {treatment.sections &&
                Object.entries(treatment.sections).map(([area, sectionData]) => (
                  <div key={area} className="area">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedForDelete.includes(`${toothNumber}-${area}`)}
                        onChange={() => handleCheckboxChange(toothNumber, area)}
                        className="delete-checkbox"
                      />
                      Área: {AREA_LABELS[area] || area} Tratamiento: {sectionData.type || treatment.type} Estado: {STATUS_LABELS[sectionData.status] || sectionData.status}
                    </label>
                  </div>
                ))}
            </li>
          ))}
        </ul>
        <div className="actions">
          <button
            onClick={() => onDeleteSelected()}
            className="btn-delete"
          >
            Eliminar seleccionados
          </button>
          <button
            onClick={onClose}
            className="btn-cancel"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};


export default DeleteTreatmentModal;