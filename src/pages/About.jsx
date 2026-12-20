import PageHero from '../components/PageHero';
import ProjectOverview from '../components/ProjectOverview';
import MissionVision from '../components/MissionVision';
import ProjectObjectives from '../components/ProjectObjectives';
import ResearchActivities from '../components/ResearchActivities';
import ProjectImpact from '../components/ProjectImpact';
import EUFunding from '../components/EUFunding';
import ConsortiumGlance from '../components/ConsortiumGlance';
import RolesContributions from '../components/RolesContributions';

import {
  useLanguage,
} from '../i18n/LanguageContext';

function About({ page }) {
  const {
    translations,
  } = useLanguage();

  const about =
    translations.about;

  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        intro={about.hero.intro}
      />

      {page.sections.map((section) => {
        switch (section.id) {
          case 'project-overview':
            return (
              <ProjectOverview
                id={section.id}
                key={section.id}
              />
            );

          case 'mission-and-vision':
            return (
              <MissionVision
                id={section.id}
                key={section.id}
              />
            );

          case 'objectives':
            return (
              <ProjectObjectives
                id={section.id}
                key={section.id}
              />
            );

          case 'research-activities':
            return <ResearchActivities id={section.id} key={section.id} />;

          case 'impact':
            return (
              <ProjectImpact
                id={section.id}
                key={section.id}
              />
            );

          case 'eu-funding':
            return (
              <EUFunding
                id={section.id}
                key={section.id}
              />
            );

          case 'consortium-at-a-glance':
            return (
              <ConsortiumGlance
                id={section.id}
                key={section.id}
              />
            );

          case 'roles-and-contributions':
            return <RolesContributions id={section.id} key={section.id} />;

          default:
            return null;
        }
      })}
    </>
  );
}

export default About;
