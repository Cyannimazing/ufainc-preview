import ufaContent from '../data/ufa_content.json';
import PageMotion from '../components/motion/PageMotion';
import HeroAndOverview from '../components/HeroAndOverview';
import AccessLiveRegister from '../components/AccessLiveRegister';
import PaymentsBoostNewsEvents from '../components/PaymentsBoostNewsEvents';
import SportsCasinoMobileAccount from '../components/SportsCasinoMobileAccount';

export default function HomePage() {
  return (
    <PageMotion>
      <main className="min-h-screen bg-plum text-ink">
        <HeroAndOverview data={ufaContent} />
        <AccessLiveRegister data={ufaContent} />
        <PaymentsBoostNewsEvents data={ufaContent} />
        <SportsCasinoMobileAccount data={ufaContent} />
      </main>
    </PageMotion>
  );
}
