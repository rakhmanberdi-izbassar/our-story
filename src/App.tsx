import Hero from "./components/Hero";
import LoveCounter from "./components/LoveCounter";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import MusicSection from "./components/MusicSection";
// import VoiceMessage from "./components/VoiceMessage";
import LoveReasons from "./components/LoveReasons";
import TimeCapsule from "./components/TimeCapsule";
import SecretLetter from "./components/SecretLetter";
import FutureDreams from "./components/FutureDreams";
import FinalSection from "./components/FinalSection";
import LoveLockScreen from "./components/LoveLockScreen";
import Declaration from "./components/Declaration";

export default function App() {
  return (
    <main className="bg-[#fffafc] text-slate-800">
      <LoveLockScreen>
        <Hero />
        <LoveCounter />
        <Timeline />
        <Gallery />
        <MusicSection />
        {/* <VoiceMessage /> */}
        <LoveReasons />
        <TimeCapsule />
        <SecretLetter />
        <FutureDreams />
        <Declaration/>
        <FinalSection />
      </LoveLockScreen>
    </main>
  );
}
