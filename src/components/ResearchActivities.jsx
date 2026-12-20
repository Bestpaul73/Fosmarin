import { Link } from 'react-router-dom';
import { researchActivities } from '../data/researchActivities';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';

import '../styles/research-activities.scss';

function ResearchActivities({ id }) {
  const { translations, getLocalizedPath } = useLanguage();
  const copy = translations.about.researchActivities;

  return (
    <section className='research-activities' id={id} aria-labelledby='research-activities-title'>
      <div className='research-activities-inner'>
        <Reveal as='header' className='research-activities-header'>
          <h2 id='research-activities-title'>{copy.title}</h2>
        </Reveal>

        <div className='research-activities-grid'>
          {researchActivities.map((activity, index) => {
            const item = copy.items[activity.id];

            return (
              <Reveal as='article' className='research-activity-card' key={activity.id}>
                <span className='research-activity-number'>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className='research-activities-footer'>
          <Link className='research-activity-link' to={getLocalizedPath('/about#consortium-at-a-glance')}>
            {copy.consortiumLink}
            <span aria-hidden='true'>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default ResearchActivities;
