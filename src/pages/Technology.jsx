import PageHero from '../components/PageHero';
import HowItWorks from '../components/HowItWorks';
import PredictiveAnalytics from '../components/PredictiveAnalytics';
import IntegrationSecurity from '../components/IntegrationSecurity';

import { useLanguage } from '../i18n/LanguageContext';

function Technology({ page }) {
  const { translations } = useLanguage();
  const technology = translations.technology;

  return (
    <>
      <PageHero
        eyebrow={technology.hero.eyebrow}
        title={technology.hero.title}
        intro={technology.hero.intro}
      />

      {page.sections.map((section) => {
        switch (section.id) {
          case 'how-it-works':
            return <HowItWorks id={section.id} key={section.id} />;
          case 'predictive-analytics-and-ai':
            return <PredictiveAnalytics id={section.id} key={section.id} />;
          case 'integration-interoperability-and-security':
            return <IntegrationSecurity id={section.id} key={section.id} />;
          default:
            return null;
        }
      })}
    </>
  );
}

export default Technology;
