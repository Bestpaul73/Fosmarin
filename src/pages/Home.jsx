import Hero from '../components/Hero';
import LatestNews from '../components/LatestNews';
import PartnerMap from '../components/PartnerMap';
import KeyProjectPillars from '../components/KeyProjectPillars';

function Home() {
  return (
    <>
      <Hero />
      <LatestNews />
      <PartnerMap id='partner-map' />
      <KeyProjectPillars />
    </>
  );
}

export default Home;
