import { useEffect, useState } from 'react';
import './Tooth.css';
import ToothControl from './ToothControl';

const permanentToothSvgModules = import.meta.glob('../assets/dientes/permanente/*.svg', { eager: false, as: 'url' });
const temporaryToothSvgModules = import.meta.glob('../assets/dientes/temporal/*.svg', { eager: false, as: 'url' });

const toothImageCache = {};

const Tooth = ({
  number,
  status,
  selectedDentition,
  treatment,
  onClick,
  onSectionClick,
  isSelectingArea,
  selectedAreas,
  isPartofSelectionGroup,
  isPermanentlyGrouped,
  isSelectedInGroup})  => {
  const [toothImageUrl, setToothImageUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasSvgLoadError, setHasSvgLoadError] = useState(false);

  useEffect(() => {
    setHasSvgLoadError(false);
    setToothImageUrl(null);

    const currentDentition = selectedDentition === 'seleccionar' ? 'permanente' : selectedDentition;

    let currentToothModules;
    if (currentDentition === 'permanente') {
      currentToothModules = permanentToothSvgModules;
    } else if (currentDentition === 'temporal') {
      currentToothModules = temporaryToothSvgModules;
    }

    const svgPathInGlob = `../assets/dientes/${currentDentition}/${number}.svg`;

    if (toothImageCache[svgPathInGlob]) {
      setToothImageUrl(toothImageCache[svgPathInGlob]);
      setIsLoading(false);
      return;
    }

    const loadSvgModule = currentToothModules[svgPathInGlob];

    if (loadSvgModule) {
      setIsLoading(true);
      loadSvgModule()
        .then(url => {
          toothImageCache[svgPathInGlob] = url;
          setToothImageUrl(url);
          setIsLoading(false);
        })
        .catch(err => {
          setHasSvgLoadError(true);
          setIsLoading(false);
          setToothImageUrl(null);
        });
    } else {
      setHasSvgLoadError(true);
      setIsLoading(false);
      setToothImageUrl(null);
    }
  }, [number, selectedDentition]);

  const wrapperClass = isPermanentlyGrouped ? 'is-in-group' : (isPartofSelectionGroup ? 'is-in-group' : '');
  
  return (
    <div className={`tooth-wrapper ${wrapperClass}`}>
      <div className={`tooth-container ${isSelectedInGroup ? 'tooth-selected-group' : ''}`}>
        <div className="tooth-image-wrapper">
          {isLoading ? (
            <div className="loading-image-placeholder"></div>
          ) : hasSvgLoadError ? (
            <div className="svg-missing-placeholder"></div>
          ) : toothImageUrl ? (
            <img src={toothImageUrl} alt={`Diente ${number}`} className="tooth-image" />
          ) : (
            <div className="svg-missing-placeholder"></div>
          )}
        </div>
      </div>
      
      <ToothControl 
        number={number} 
        status={status}
        treatment={treatment}
        onNumberClick={onClick}
        onSectionClick={onSectionClick}
        isSelectingArea={isSelectingArea}
        selectedAreas={selectedAreas}
      />
    </div>
  );
};



export default Tooth;