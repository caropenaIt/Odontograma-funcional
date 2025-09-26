import React, { useState } from 'react';
import './ToothControl.css';
import TreatmentDetailsModal from './TreatmentDetailsModal';

// Mapa de secciones del diente según nomenclatura odontológica
const TOOTH_SECTIONS = {
  // Superior derecha (1.x)
  '18': { top: 'Vestibular', right: 'Distal', bottom: 'Palatina', left: 'Mesial', center: 'Oclusal' },
  '17': { top: 'Vestibular', right: 'Distal', bottom: 'Palatina', left: 'Mesial', center: 'Oclusal' },
  '16': { top: 'Vestibular', right: 'Distal', bottom: 'Palatina', left: 'Mesial', center: 'Oclusal' },
  '15': { top: 'Vestibular', right: 'Distal', bottom: 'Palatina', left: 'Mesial', center: 'Oclusal' },
  '14': { top: 'Vestibular', right: 'Distal', bottom: 'Palatina', left: 'Mesial', center: 'Oclusal' },
  '13': { top: 'Vestibular', right: 'Distal', bottom: 'Palatina', left: 'Mesial', center: 'Incisal' },
  '12': { top: 'Vestibular', right: 'Distal', bottom: 'Palatina', left: 'Mesial', center: 'Incisal' },
  '11': { top: 'Vestibular', right: 'Distal', bottom: 'Palatina', left: 'Mesial', center: 'Incisal' },

  // Superior izquierda (2.x)
  '21': { top: 'Vestibular', right: 'Mesial', bottom: 'Palatina', left: 'Distal', center: 'Incisal' },
  '22': { top: 'Vestibular', right: 'Mesial', bottom: 'Palatina', left: 'Distal', center: 'Incisal' },
  '23': { top: 'Vestibular', right: 'Mesial', bottom: 'Palatina', left: 'Distal', center: 'Incisal' },
  '24': { top: 'Vestibular', right: 'Mesial', bottom: 'Palatina', left: 'Distal', center: 'Oclusal' },
  '25': { top: 'Vestibular', right: 'Mesial', bottom: 'Palatina', left: 'Distal', center: 'Oclusal' },
  '26': { top: 'Vestibular', right: 'Mesial', bottom: 'Palatina', left: 'Distal', center: 'Oclusal' },
  '27': { top: 'Vestibular', right: 'Mesial', bottom: 'Palatina', left: 'Distal', center: 'Oclusal' },
  '28': { top: 'Vestibular', right: 'Mesial', bottom: 'Palatina', left: 'Distal', center: 'Oclusal' },

  // Inferior izquierda (4.x)
  '48': { top: 'Vestibular', right: 'Distal', bottom: 'Lingual', left: 'Mesial', center: 'Oclusal' },
  '47': { top: 'Vestibular', right: 'Distal', bottom: 'Lingual', left: 'Mesial', center: 'Oclusal' },
  '46': { top: 'Vestibular', right: 'Distal', bottom: 'Lingual', left: 'Mesial', center: 'Oclusal' },
  '45': { top: 'Vestibular', right: 'Distal', bottom: 'Lingual', left: 'Mesial', center: 'Oclusal' },
  '44': { top: 'Vestibular', right: 'Distal', bottom: 'Lingual', left: 'Mesial', center: 'Oclusal' },
  '43': { top: 'Vestibular', right: 'Distal', bottom: 'Lingual', left: 'Mesial', center: 'Incisal' },
  '42': { top: 'Vestibular', right: 'Distal', bottom: 'Lingual', left: 'Mesial', center: 'Incisal' },
  '41': { top: 'Vestibular', right: 'Distal', bottom: 'Lingual', left: 'Mesial', center: 'Incisal' },

  // Inferior derecha (3.x)
  '31': { top: 'Vestibular', right: 'Mesial', bottom: 'Lingual', left: 'Distal', center: 'Incisal' },
  '32': { top: 'Vestibular', right: 'Mesial', bottom: 'Lingual', left: 'Distal', center: 'Incisal' },
  '33': { top: 'Vestibular', right: 'Mesial', bottom: 'Lingual', left: 'Distal', center: 'Incisal' },
  '34': { top: 'Vestibular', right: 'Mesial', bottom: 'Lingual', left: 'Distal', center: 'Oclusal' },
  '35': { top: 'Vestibular', right: 'Mesial', bottom: 'Lingual', left: 'Distal', center: 'Oclusal' },
  '36': { top: 'Vestibular', right: 'Mesial', bottom: 'Lingual', left: 'Distal', center: 'Oclusal' },
  '37': { top: 'Vestibular', right: 'Mesial', bottom: 'Lingual', left: 'Distal', center: 'Oclusal' },
  '38': { top: 'Vestibular', right: 'Mesial', bottom: 'Lingual', left: 'Distal', center: 'Oclusal' }
};

// Función para obtener el nombre de la sección según el diente
const getSectionName = (toothNumber, section) => {
  const toothData = TOOTH_SECTIONS[toothNumber] || {};
  return toothData[section] || '';
};

const ToothControl = ({ number, status, onSectionClick, onNumberClick, treatment, isSelectingArea }) => {
  const [showTreatmentModal, setShowTreatmentModal] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);

  const getStatusName = (status) => {
    if (!status) return 'Sin estado';
    const statusMap = {
      'realizado': 'Realizado',
      'pendiente': 'Pendiente',
      'diagnostico': 'Diagnóstico',
      'diagnóstico': 'Diagnóstico'
    };
    return statusMap[status] || status;
  };

  const getTreatmentName = (treatment) => {
    if (!treatment || !treatment.type) return 'Sin tratamiento';
    return treatment.type;
  };

  const getSectionColor = (section) => {
    // Si hay un estado general para todo el diente, aplicarlo al centro
    if (typeof status === 'string' && section === 'center') {
      // Asegurarse de que el estado esté en minúsculas y sin espacios
      const normalizedStatus = status.trim().toLowerCase();
      return normalizedStatus;
    }
    
    // Si hay un estado específico para la sección
    if (status && status[section]) {
      const sectionStatus = status[section];
      // Asegurarse de que el estado esté en minúsculas y sin espacios
      const normalizedStatus = String(sectionStatus).trim().toLowerCase();
      return normalizedStatus;
    }
    
    return '';
  };

  const getSectionClass = (section) => {
    const colorClass = getSectionColor(section);
    const baseClass = section === 'center' ? 'center-circle' : `tooth-section ${section}`;
    
    // Solo agregar la clase de color si existe
    if (colorClass) {
      // Normalizar el nombre de la clase para asegurar que coincida con el CSS
      const normalizedStatus = colorClass
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, '-');
      
      return `${baseClass} status-${normalizedStatus}`;
    }
    
    return baseClass;
  };

  const hasStatusInSection = (section) => {
    if (!status) return false;
    if (typeof status === 'string') return section === 'center' && status;
    return !!status[section];
  };

  const hasTreatmentInSection = (section) => {
    if (!treatment) return false;
    
    // Si es un tratamiento para todo el diente, todas las secciones lo tienen
    if (treatment.isFullTooth) {
      return section === 'center';
    }
    
    // Si hay tratamientos por sección, verificar si esta sección tiene uno
    if (treatment.sections && treatment.sections[section]) {
      return true;
    }
    
    return false;
  };

  const handleCenterClick = (e) => {
    e.stopPropagation();
    const section = 'center';
    setSelectedSection(section);
    
    // Si estamos en modo selección, notificar la selección y no abrir el modal
    if (isSelectingArea) {
      onSectionClick(section);
      return;
    } 
    
    // Solo abrir el modal si no estamos en modo selección
    setShowTreatmentModal(true);
  };

  const handleClick = (section, e) => {
    e.stopPropagation();
    const hasStatus = hasStatusInSection(section);
    const hasTreatment = hasTreatmentInSection(section);
    
    if (isSelectingArea) {
      onSectionClick(section);
    } else if (hasStatus || hasTreatment) {
      setSelectedSection(section);
      setShowTreatmentModal(true);
    }
    // No hacer nada si no hay estado ni tratamiento en esta sección
  };
  
  // Obtener el tratamiento para la sección seleccionada
  const getTreatmentForSection = (section) => {
    if (!treatment) return null;
    
    // Si es un tratamiento para todo el diente
    if (treatment.isFullTooth) {
      return {
        type: treatment.type || 'Sin tratamiento',
        status: typeof status === 'string' ? status : (status?.center || ''),
        date: treatment.date || new Date().toISOString(),
        isFullTooth: true
      };
    }
    
    // Si es un tratamiento por sección
    if (treatment.sections && treatment.sections[section]) {
      return {
        type: treatment.sections[section].type || 'Sin tratamiento',
        status: treatment.sections[section].status || '',
        date: treatment.sections[section].date || new Date().toISOString(),
        isFullTooth: false
      };
    }
    
    // Si no hay tratamiento para esta sección, pero hay un tratamiento general
    if (treatment.type) {
      return {
        type: treatment.type,
        status: status?.[section] || '',
        date: treatment.date || new Date().toISOString(),
        isFullTooth: false
      };
    }
    
    return null;
  };
  
  // Obtener el tratamiento actual para mostrar en el modal
  const currentTreatment = selectedSection ? getTreatmentForSection(selectedSection) : null;

  const closeModal = () => {
    setShowTreatmentModal(false);
    setSelectedSection(null);
  };

  const fullToothColor = typeof status === 'string'
    ? status === 'realizado' ? '#28a745'
    : status === 'pendiente' ? '#dc3545'
    : status === 'diagnóstico' ? '#007bff'
    : '#94a3b8'
    : '#94a3b8';

  const toothNumberClass = typeof status === 'string' ? status : '';
  const hasStatus = status && (typeof status === 'string' || Object.keys(status).length > 0);

  return (
    <div className={`tooth-control ${isSelectingArea ? 'is-selecting-area' : ''}`}>
      {showTreatmentModal && currentTreatment && (
        <TreatmentDetailsModal 
          isOpen={showTreatmentModal} 
          onClose={closeModal} 
          treatment={{
            toothNumber: number,
            type: currentTreatment.type || 'Sin tratamiento',
            status: currentTreatment.status || '',
            statusName: getStatusName(currentTreatment.status || ''),
            date: currentTreatment.date ? new Date(currentTreatment.date).toLocaleDateString() : 'No especificada',
            notes: currentTreatment.notes || 'Sin notas adicionales',
            section: currentTreatment.isFullTooth 
              ? 'Diente completo'
              : selectedSection 
                ? getSectionName(number, selectedSection) || 'Completo'
                : 'Completo',
            isFullTooth: currentTreatment.isFullTooth || false
          }} 
        />
      )}
      <svg 
        width="42" 
        height="42" 
        viewBox="0 0 42 42" 
        className="tooth-svg"
        preserveAspectRatio="xMidYMid meet"
        onClick={handleCenterClick}
      >
      <circle 
        cx="21" 
        cy="21" 
        r="20.5" 
        fill="white"
        stroke={fullToothColor}
        strokeWidth="1"
      />

        <g fill="none">
          <line 
            x1="21" y1="0" x2="21" y2="42" 
            stroke={fullToothColor}
            strokeWidth="1"
          />
          <line 
            x1="0" y1="21" x2="42" y2="21" 
            stroke={fullToothColor}
            strokeWidth="1"
          />
          
           <circle 
            className={getSectionClass('center')}
            cx="21" 
            cy="21" 
            r="8" 
            style={{
              stroke: fullToothColor,
              fill: 'white',
              transition: 'all 0.3s ease'
            }}
            strokeWidth="1.5"
            onClick={handleCenterClick}
          />
        </g>

        <defs>
          <mask id={`hole-${number}`}>
            <rect width="100%" height="100%" fill="white" />
            <circle cx="21" cy="21" r="8" fill="black" />
          </mask>
        </defs>

        <path
          className={getSectionClass('top')}
          d="M21,21 L21,1 A20,20 0 0,1 41,21 L21,21 Z"
          mask={`url(#hole-${number})`}
          onClick={(e) => handleClick('top', e)}
        />

        <path
          className={getSectionClass('right')}
          d="M21,21 L41,21 A20,20 0 0,1 21,41 L21,21 Z"
          mask={`url(#hole-${number})`}
          onClick={(e) => handleClick('right', e)}
        />

        <path
          className={getSectionClass('bottom')}
          d="M21,21 L21,41 A20,20 0 0,1 1,21 L21,21 Z"
          mask={`url(#hole-${number})`}
          onClick={(e) => handleClick('bottom', e)}
        />

        <path
          className={getSectionClass('left')}
          d="M21,21 L1,21 A20,20 0 0,1 21,1 L21,21 Z"
          mask={`url(#hole-${number})`}
          onClick={(e) => handleClick('left', e)}
        />
         <circle 
          className={getSectionClass('center')}
          cx="21" 
          cy="21" 
          r="8"
          style={{
            transition: 'all 0.3s ease'
          }}
          onClick={handleCenterClick}
        >
          <title>{number}</title>
        </circle>
      </svg>
      <div 
        className={`tooth-number ${hasStatus ? 'has-status === Realizado' : ''}`}
        onClick={() => onNumberClick(number)}
        style={{ 
          cursor: 'pointer',
          userSelect: 'none',
          transition: 'transform 0.2s',
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {number}
      </div>
    </div>
  );
};




export default ToothControl;
