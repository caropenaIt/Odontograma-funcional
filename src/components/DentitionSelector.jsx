import React from 'react';
import './DentitionSelector.css';
import eliminar from '../assets/BotonEliminar.svg';

const DentitionSelector = ({ selectedDentition, onSelectDentition, onDeleteTreatments }) => {
  return (
    <div className="dentition-selector-container">
      <select
        id="dentition-select"
        value={selectedDentition}
        onChange={(e) => onSelectDentition(e.target.value)}
        className="dentition-select"
      >
        <option value="seleccionar">Seleccionar dentición</option>
        <option value="permanente">Dentición permanente</option>
        <option value="temporal">Dentición temporal</option>
      </select>
      <img
        src={eliminar}
        alt="eliminar"
        style={{ cursor: 'pointer' }}
        onClick={onDeleteTreatments}
      />
    </div>
  );
};

export default DentitionSelector;