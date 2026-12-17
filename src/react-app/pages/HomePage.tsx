import Hero from '@/react-app/components/Hero';
import Marquee from '@/react-app/components/Marquee';
import SelectedWorks from '@/react-app/components/SelectedWorks';
import AboutTeaser from '@/react-app/components/AboutTeaser';
import BehanceBand from '@/react-app/components/BehanceBand';
import CtaBand from '@/react-app/components/CtaBand';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={['ANIMAÇÃO 2D', 'RIGGING', 'MOTION DESIGN', 'DIREÇÃO DE CÂMERA', 'COMPOSIÇÃO VISUAL']} />
      <SelectedWorks />
      <Marquee items={['作画', '動画', 'DROP STUDIO', '編集', 'ドロップ']} reverse speed={44} className="marquee-alt" />
      <AboutTeaser />
      <BehanceBand />
      <CtaBand />
    </>
  );
}
