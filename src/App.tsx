import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { AppRoute, ParticleMode, SocialPlatform, ThemeMode, WorkItem } from './types/blog';
import { SEED_WORKS } from './data/seed';
import {
  deletePlatformById,
  loadPersistedState,
  PlatformDraftInput,
  savePersistedState,
  toggleThemeMode,
  upsertPlatform,
} from './utils/storage';
import { ParticleFieldCanvas } from './components/ParticleFieldCanvas';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { WorksView } from './components/WorksView';
import { GitHubView } from './components/GitHubProjects';
import { ConnectView } from './components/ConnectView';
import { WorkDetailModal } from './components/WorkDetailModal';

const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 16, scale: 0.992 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.996 },
  transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] as const },
};

export default function App() {
  const initialState = useMemo(() => loadPersistedState(), []);

  const [route, setRoute] = useState<AppRoute>('home');
  const [platforms, setPlatforms] = useState<SocialPlatform[]>(initialState.platforms);
  const [particleMode, setParticleMode] = useState<ParticleMode>(initialState.particleMode);
  const [theme, setTheme] = useState<ThemeMode>(initialState.theme);

  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [warpTrigger, setWarpTrigger] = useState<number>(0);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    savePersistedState({ platforms, particleMode, theme });
  }, [platforms, particleMode, theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => toggleThemeMode(prev));
  };

  const navigateTo = (nextRoute: AppRoute) => {
    if (nextRoute !== route) {
      setWarpTrigger((n) => n + 1);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSavePlatform = (input: PlatformDraftInput) => {
    const { platforms: next } = upsertPlatform(platforms, input);
    setPlatforms(next);
  };

  const handleDeletePlatform = (id: string) => {
    setPlatforms((prev) => deletePlatformById(prev, id));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-route={route}
        data-theme={theme}
        className="relative min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#050507] dark:text-[#F1F5F9] flex flex-col transition-colors duration-200"
      >
        {/* Interactive 3D Particle Field Background */}
        <ParticleFieldCanvas mode={particleMode} warpTrigger={warpTrigger} theme={theme} />

        {/* Fixed 3-Zone Top Navigation */}
        <Navbar
          activeRoute={route}
          onNavigate={navigateTo}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        {/* Sci-fi Warp Light Beam on Page Transition */}
        <AnimatePresence>
          {warpTrigger > 0 && (
            <motion.div
              key={`warp-beam-${warpTrigger}`}
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0.95 }}
              animate={{ scaleX: 1, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none fixed left-0 top-16 z-40 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-[#2563EB] to-[#38BDF8] dark:via-[#38BDF8] dark:to-white"
            />
          )}
        </AnimatePresence>

        {/* Animated Page Transition Stage */}
        <main className="relative z-10 flex-1">
          <AnimatePresence mode="wait">
            {route === 'home' && (
              <motion.div key="home" {...PAGE_TRANSITION}>
                <HomeView
                  works={SEED_WORKS}
                  platforms={platforms}
                  particleMode={particleMode}
                  onChangeParticleMode={setParticleMode}
                  onSelectWork={setSelectedWork}
                  onNavigate={navigateTo}
                />
              </motion.div>
            )}

            {route === 'works' && (
              <motion.div key="works" {...PAGE_TRANSITION}>
                <WorksView works={SEED_WORKS} onSelectWork={setSelectedWork} />
              </motion.div>
            )}

            {route === 'github' && (
              <motion.div key="github" {...PAGE_TRANSITION}>
                <GitHubView />
              </motion.div>
            )}

            {route === 'connect' && (
              <motion.div key="connect" {...PAGE_TRANSITION}>
                <ConnectView
                  platforms={platforms}
                  onSavePlatform={handleSavePlatform}
                  onDeletePlatform={handleDeletePlatform}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer platforms={platforms} onNavigate={navigateTo} />

        {/* Fullscreen Work Lightbox Modal */}
        <WorkDetailModal work={selectedWork} onClose={() => setSelectedWork(null)} />
      </div>
    </MotionConfig>
  );
}
