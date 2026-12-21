import { Link } from 'react-router-dom';

import HeroVisual from './HeroVisual';
import Reveal from './Reveal';

import { useLanguage } from '../i18n/LanguageContext';

import '../styles/hero.scss';

function Hero() {
  const { translations, getLocalizedPath } = useLanguage();

  const hero = translations.home.hero;

  return (
    <section className='hero' aria-labelledby='hero-title'>
      <div className='hero-inner'>
        <Reveal className='hero-copy'>
          <p className='hero-eyebrow'>{hero.eyebrow}</p>

          <h1 className='hero-title' id='hero-title'>
            {hero.titleBefore}

            <em>{hero.titleEmphasis}</em>

            {hero.titleAfter}
          </h1>

          <p className='hero-lead'>{hero.lead}</p>

          <div className='hero-actions'>
            <Link className='hero-button' to={getLocalizedPath('/technology#how-it-works')}>
              {hero.primaryAction}
            </Link>

            <Link className='hero-button' to={getLocalizedPath('/about#mission-and-vision')}>
              {hero.secondaryAction}
            </Link>
          </div>
        </Reveal>

        <HeroVisual />
      </div>

      <div className='hero-transition' aria-hidden='true' />
    </section>
  );
}

export default Hero;
