import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

import europeMap from '../assets/europe-map.svg';
import { partnerMapRegions } from '../data/partnerMapRegions';
import { consortiumCountries, partners } from '../data/partners';
import { useLanguage } from '../i18n/LanguageContext';

import '../styles/consortium-page.scss';

const mapPositions = {
  FO: { x: 35.3, y: 29.4 },
  UK: { x: 34.33, y: 43.75 },
  DK: { x: 52.24, y: 40 },
  AT: { x: 58.36, y: 61 },
  IT: { x: 55.97, y: 73 },
  ES: { x: 31.79, y: 79 },
  EL: { x: 70.15, y: 82.25 },
  CY: { x: 87.16, y: 92.25 },
};

function PartnerMap({ id }) {
  const { translations } = useLanguage();
  const copy = translations.consortium;
  const [activeCode, setActiveCode] = useState(null);
  const mapRef = useRef(null);
  const closeTimer = useRef(null);

  const countries = consortiumCountries.map((country) => ({
    ...country,
    label: copy.countries[country.name] || country.name,
    partners: partners.filter((partner) => partner.countryCode === country.code),
    position: mapPositions[country.code],
  }));
  const activeCountry = countries.find((country) => country.code === activeCode);

  function showCountry(code) {
    clearTimeout(closeTimer.current);
    setActiveCode(code);
  }

  function scheduleClose() {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveCode(null), 180);
  }

  function closeCountry() {
    clearTimeout(closeTimer.current);
    setActiveCode(null);
  }

  function hoverCountry(event, code) {
    if (event.pointerType !== 'touch') showCountry(code);
  }

  useEffect(() => {
    function closeOutside(event) {
      if (!mapRef.current?.contains(event.target)) {
        clearTimeout(closeTimer.current);
        setActiveCode(null);
      }
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        clearTimeout(closeTimer.current);
        setActiveCode(null);
      }
    }

    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      clearTimeout(closeTimer.current);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <section className='consortium-section consortium-map' id={id} aria-labelledby='partner-map-title'>
      <div className='consortium-page-inner'>
        <Reveal as='header' className='consortium-section-header'>
          <p className='consortium-page-eyebrow'>{copy.partnerMap.eyebrow}</p>
          <h2 id='partner-map-title'>{copy.partnerMap.title}</h2>
          <p className='consortium-section-intro'>{copy.partnerMap.intro}</p>
        </Reveal>

        <Reveal className='partner-map-layout'>
          <div className='partner-map-visual' ref={mapRef}>
            <div
              className='partner-map-canvas'
              onClick={(event) => {
                if (event.target === event.currentTarget || event.target.classList.contains('partner-map-image')) closeCountry();
              }}
            >
              <img className='partner-map-image' src={europeMap} alt='' />

              <svg className='partner-map-regions' viewBox='0 0 720 429.85' aria-hidden='true'>
                {countries.map((country) => (
                  <path
                    key={country.code}
                    data-country={country.code}
                    d={partnerMapRegions[country.code]}
                    className={activeCode === country.code ? 'is-active' : undefined}
                    onPointerEnter={(event) => hoverCountry(event, country.code)}
                    onPointerLeave={(event) => event.pointerType !== 'touch' && scheduleClose()}
                    onClick={() => showCountry(country.code)}
                  />
                ))}
              </svg>

              {countries.map((country) => (
                <button
                  type='button'
                  className={`partner-map-marker${activeCode === country.code ? ' is-active' : ''}`}
                  key={country.code}
                  data-country={country.code}
                  aria-label={`${country.label}: ${country.partners.map((partner) => partner.name).join(', ')}`}
                  aria-expanded={activeCode === country.code}
                  style={{ '--point-x': `${country.position.x}%`, '--point-y': `${country.position.y}%` }}
                  onPointerEnter={(event) => hoverCountry(event, country.code)}
                  onPointerLeave={(event) => event.pointerType !== 'touch' && scheduleClose()}
                  onFocus={(event) => event.currentTarget.matches(':focus-visible') && showCountry(country.code)}
                  onBlur={scheduleClose}
                  onClick={() => showCountry(country.code)}
                >
                  <span className='partner-map-marker-ring' aria-hidden='true'>
                    <span className='partner-map-marker-dot' />
                  </span>
                  <span className='partner-map-marker-label' aria-hidden='true'>
                    <strong>{country.code}</strong>
                    <small>{country.partners.length} {country.partners.length === 1 ? copy.partnerMap.partner : copy.partnerMap.partners}</small>
                  </span>
                </button>
              ))}

              {activeCountry && (
                <div
                  className={`partner-map-popup${activeCountry.position.y < 45 ? ' partner-map-popup--below' : ''}`}
                  aria-hidden='true'
                  style={{ '--point-x': `${activeCountry.position.x}%`, '--point-y': `${activeCountry.position.y}%` }}
                  onPointerEnter={() => clearTimeout(closeTimer.current)}
                  onPointerLeave={(event) => event.pointerType !== 'touch' && scheduleClose()}
                >
                  <div>
                    <strong>{activeCountry.label}</strong>
                    <span>{activeCountry.code}</span>
                  </div>
                  <p>{activeCountry.partners.map((partner) => partner.name).join(' · ')}</p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PartnerMap;
