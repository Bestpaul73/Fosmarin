import Reveal from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';
import sea1 from '../assets/sea1.jpg';

function HeroVisual() {
  const { translations } = useLanguage();

  return (
    <Reveal className='hero-visual'>
      <img
        src={sea1}
        alt={translations.home.heroVisual.imageAlt}
        width={1032}
        height={1280}
        fetchPriority='high'
      />
    </Reveal>
  );
}

export default HeroVisual;
