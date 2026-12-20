import PageHero from '../components/PageHero';
import ContactFormSection from '../components/ContactFormSection';
import GetInTouchSection from '../components/GetInTouchSection';
import ContactSocialSection from '../components/ContactSocialSection';

import { useLanguage } from '../i18n/LanguageContext';

import '../styles/contact-page.scss';

function Contact({ page }) {
  const { translations } = useLanguage();
  const contact = translations.contact;
  const formSection = page.sections.find(({ id }) => id === 'contact-form');

  return (
    <>
      <div className='contact-main'>
        <PageHero
          eyebrow={contact.hero.eyebrow}
          title={contact.hero.title}
          intro={contact.hero.intro}
        />
        {formSection && <ContactFormSection id={formSection.id} />}
      </div>

      {page.sections.filter(({ id }) => id !== 'contact-form').map((section) => {
        switch (section.id) {
          case 'get-in-touch':
            return <GetInTouchSection id={section.id} key={section.id} />;
          case 'social-media-links':
            return <ContactSocialSection id={section.id} key={section.id} />;
          default:
            return null;
        }
      })}
    </>
  );
}

export default Contact;
