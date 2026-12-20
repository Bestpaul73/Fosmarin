import Reveal from './Reveal';

function UseCaseSection({ id, useCase, reverse = false }) {
  return (
    <section
      className={`use-case-section ${reverse ? 'use-case-section--reverse' : ''}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className='use-case-inner'>
        <Reveal className='use-case-number'>
          <span>{useCase.number}</span>
        </Reveal>

        <Reveal className='use-case-main'>
          <p className='use-case-eyebrow'>{useCase.eyebrow}</p>
          <h2 id={`${id}-title`}>{useCase.title}</h2>
          <p className='use-case-intro'>{useCase.intro}</p>
        </Reveal>
      </div>
    </section>
  );
}

export default UseCaseSection;
