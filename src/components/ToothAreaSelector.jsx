import React, { useState, useEffect } from 'react';
import './ToothAreaSelector.css'; // Crear este archivo CSS

// Rutas SVG precisas para un círculo dividido en 5 áreas (Mesial, Distal, Bucal, Lingual, Oclusal)
// Asumiendo un viewBox="0 0 100 100" y un radio externo de 50, radio interno de 20 (para oclusal)
const refinedImageBasedAreas = [
  // Center (Oclusal/Central)
  { id: 'O', label: 'Oclusal', pathD: "M50,30 A20,20 0 1,0 50,70 A20,20 0 1,0 50,30 Z" },
  // Top (Bucal)
  { id: 'B', label: 'Bucal', pathD: "M50,30 L50,0 A50,50 0 0,1 100,50 L70,50 A20,20 0 0,0 50,30 Z" },
  // Right (Distal)
  { id: 'D', label: 'Distal', pathD: "M70,50 L100,50 A50,50 0 0,1 50,100 L50,70 A20,20 0 0,0 70,50 Z" },
  // Bottom (Lingual)
  { id: 'L', label: 'Lingual', pathD: "M50,70 L50,100 A50,50 0 0,1 0,50 L30,50 A20,20 0 0,0 50,70 Z" },
  // Left (Mesial)
  { id: 'M', label: 'Mesial', pathD: "M30,50 L0,50 A50,50 0 0,1 50,0 L50,30 A20,20 0 0,0 30,50 Z" },
];


const ToothAreaSelector = ({
  toothNumber,
  onAreasSelected, // Callback cuando las áreas son confirmadas: (toothNumber, selectedAreasArray)
  activeTreatment, // Tratamiento seleccionado globalmente (no usado para colorear áreas seleccionadas, pero podría serlo)
  activeTreatmentStatusType, // Tipo de estado seleccionado globalmente ('realizado', 'pendiente', null)
  currentToothAreasStatus = {}, // { M: {status, treatment}, D: {status, treatment}, ...} - Estado de áreas ya aplicadas al diente
}) => {
  const [selectedAreas, setSelectedAreas] = useState([]); // Array de IDs de áreas seleccionadas temporalmente (ej: [ 'M', 'D' ])

  // Reiniciar la selección de áreas cuando el diente activo cambie
  useEffect(() => {
    setSelectedAreas([]); // Limpiar selección al abrir para un nuevo diente
  }, [toothNumber]);


  const handleAreaClick = (areaId) => {
    setSelectedAreas(prev => {
      if (prev.includes(areaId)) {
        // Deseleccionar si ya estaba seleccionada
        return prev.filter(id => id !== areaId);
      } else {
        // Seleccionar si no estaba seleccionada
        return [...prev, areaId];
      }
    });
  };

  const getAreaFillColor = (areaId) => {
    //Si el área está actualmente seleccionada por el usuario en este selector
    if (selectedAreas.includes(areaId)) {
      if (activeTreatmentStatusType === 'realizado') return '#28a745';
      if (activeTreatmentStatusType === 'pendiente') return '#dc3545';
      return '#007bff';
    }

    //Si el área ya tiene un tratamiento aplicado (desde currentToothAreasStatus)
    if (currentToothAreasStatus[areaId]) {
      const { status: areaStatus } = currentToothAreasStatus[areaId];
      if (areaStatus === 'realizado') return '#28a745';
      if (areaStatus === 'pendiente') return '#dc3545';
      if (areaStatus === 'diagnostico') return '#007bff';
    }

    return 'transparent';
  };

  const getAreaStrokeColor = (areaId) => {
    // Si el área está seleccionada activamente
    if (selectedAreas.includes(areaId)) {
      return '#000000';
    }
    // Si el área tiene un tratamiento aplicado
    if (currentToothAreasStatus[areaId]) {
      return '#333';
    }
    return '#888';
  };

  const getAreaStrokeWidth = (areaId) => {
    // Si el área está seleccionada activamente
    if (selectedAreas.includes(areaId)) {
      return 2;
    }
    return 1;
  };

  return (
    <div className="tooth-area-selector-container">
      <h3>Seleccionar áreas para el diente {toothNumber}</h3>
      <div className="svg-wrapper">
        <svg viewBox="0 0 100 100" className="tooth-area-svg">
          {refinedImageBasedAreas.map(area => (
            <path
              key={area.id}
              d={area.pathD}
              className={`tooth-area ${selectedAreas.includes(area.id) ? 'selected' : ''}`}
              fill={getAreaFillColor(area.id)}
              stroke={getAreaStrokeColor(area.id)}
              strokeWidth={getAreaStrokeWidth(area.id)}
              onClick={() => handleAreaClick(area.id)}
            >
              <title>{area.label}</title>
            </path>
          ))}
        </svg>
      </div>
      <div className="area-actions">
        <button
          onClick={() => onAreasSelected(toothNumber, selectedAreas)}
          disabled={selectedAreas.length === 0}
        >
          Confirmar Áreas
        </button>
      </div>
    </div>
  );
};

export default ToothAreaSelector;