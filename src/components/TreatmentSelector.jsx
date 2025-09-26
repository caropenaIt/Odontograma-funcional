import React from 'react';
import './TreatmentSelector.css';

import diagnostico from '../assets/diagnostico.svg';
import limpieza from '../assets/limpieza.svg';
import obtura from '../assets/obturacion.svg';
import extra from '../assets/extraccion.svg';
import blanqueo from '../assets/blanqueamiento.svg';
import rx from '../assets/rx.svg';
import sella from '../assets/sellador.svg';
import endo from '../assets/endodoncia.svg';
import implante from '../assets/implante.svg';
import corona from '../assets/corona.svg';
import puente from '../assets/puente.svg';
import carrilla from '../assets/carilla.svg';
import apice from '../assets/apice.svg';
import prosto from '../assets/prostodoncia.svg';
import maxi from '../assets/maxilo.svg';
import ortodoncia from '../assets/ortodoncia.svg';
import bruxi from '../assets/bruxi.svg';
import period from '../assets/period.svg';
import fluor from '../assets/fluor.svg';
import frene from '../assets/frenecto.svg';

const treatments = [
  { id: 'diagnostico', name: 'Diagnóstico', icon: diagnostico },
  { id: 'limpieza', name: 'Limpieza', icon: limpieza },
  { id: 'obturacion', name: 'Obturación', icon: obtura },
  { id: 'extraccion', name: 'Extracción', icon: extra },
  { id: 'blanqueamiento', name: 'Blanqueamiento', icon: blanqueo },
  { id: 'radiografias', name: 'Radiografías', icon: rx },
  { id: 'selladores', name: 'Selladores', icon: sella },
  { id: 'endodoncia', name: 'Endodoncia', icon: endo },
  { id: 'implantes', name: 'Implantes', icon: implante },
  { id: 'coronas', name: 'Coronas', icon: corona },
  { id: 'puentes', name: 'Puentes', icon: puente },
  { id: 'carillas', name: 'Carillas', icon: carrilla },
  { id: 'apicectomia', name: 'Apicectomía', icon: apice },
  { id: 'prostodoncia', name: 'Prostodoncia', icon: prosto },
  { id: 'cirugia_maxilofacial', name: 'Cirugía maxilofacial', icon: maxi },
  { id: 'ortodoncia', name: 'Ortodoncia', icon: ortodoncia },
  { id: 'placa_antibruxismo', name: 'Placa antibruxismo', icon: bruxi },
  { id: 'periodoncia', name: 'Periodoncia', icon: period },
  { id: 'fluor', name: 'Flúor', icon: fluor },
  { id: 'frenectomia', name: 'Frenectomía', icon: frene },
];

const TreatmentSelector = ({ activeTreatment, activeTreatmentStatusType, onSelectTreatment }) => {
  return (
    <div className="treatment-selector-container">
      <div className="treatment-buttons">
        {treatments.map((treatment) => {
          const isActive = activeTreatment === treatment.id;
          let buttonClass = 'treatment-button';

          if (isActive) {
            if (activeTreatmentStatusType === 'realizado') {
              buttonClass += ' status-green';
            } else if (activeTreatmentStatusType === 'pendiente') {
              buttonClass += ' status-red';
            } else if (activeTreatmentStatusType === 'diagnostico') {
              buttonClass += ' status-blue';
            } else {
              buttonClass += ' active';
            }
          }

          return (
            <button
              key={treatment.id}
              className={buttonClass}
              onClick={() => onSelectTreatment(treatment.id)}
            >
              <img src={treatment.icon} alt={treatment.name} className="treatment-icon" />
              <span className="treatment-name">{treatment.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};



export default TreatmentSelector;
