import PageHero from '../components/PageHero';
import UseCaseSection from '../components/UseCaseSection';

import { useLanguage } from '../i18n/LanguageContext';

import threatDetection from '../assets/subsea-threat-detection.webp';

import '../styles/use-cases.scss';

function UseCases({ page }) {
  const { translations } = useLanguage();
  const useCases = translations.useCases;

  return (
    <>
      <PageHero eyebrow={useCases.hero.eyebrow} title={useCases.hero.title} intro={useCases.hero.intro} />

      <section className='use-cases-scheme'>
        <div className='use-cases-scheme-inner'>
          <img src={threatDetection} alt={useCases.schemeAlt} />
        </div>
      </section>

      {page.sections.map((section, index) => (
        <UseCaseSection
          id={section.id}
          key={section.id}
          useCase={{
            ...useCases.items[section.id],
            number: String(index + 1).padStart(2, '0'),
          }}
          reverse={index % 2 !== 0}
        />
      ))}
    </>
  );
}

export default UseCases;
