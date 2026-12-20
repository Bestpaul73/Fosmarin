import { Link } from 'react-router-dom';
import { eventItems } from '../data/news';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';

function NewsEvents({ id }) {
  const { translations, getLocalizedPath } = useLanguage();
  const copy = translations.news.events;

  return (
    <section className='news-section news-events' id={id} aria-labelledby='news-events-title'>
      <div className='news-inner'>
        <Reveal as='header' className='news-section-header'>
          <h2 id='news-events-title'>{copy.title}</h2>
        </Reveal>

        <div className='news-events-list'>
          {eventItems.map((item) => {
            const event = copy.items[item.id];
            return (
              <Reveal className='news-event-card' id={item.id} key={item.id}>
                <div className='news-event-meta'>
                  <span className='news-event-status'>{event.status}</span>
                  <time dateTime={item.date}>{event.dateLabel}</time>
                </div>
                <div className='news-event-content'>
                  <h3>{event.title}</h3>
                  <p>{event.excerpt}</p>
                  <span className='news-event-location'>{event.location}</span>
                </div>
                <Link
                  className='latest-news-link'
                  to={getLocalizedPath(item.href)}
                >
                  {event.linkLabel}
                  <span aria-hidden='true'>→</span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default NewsEvents;
