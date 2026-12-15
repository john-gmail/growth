import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { AppRoute, Article, ParticleMode, SocialPlatform, WorkItem } from './types/blog';
import { SEED_WORKS } from './data/seed';
import {
  ArticleDraftInput,
  deleteArticleById,
  deletePlatformById,
  loadPersistedState,
  PlatformDraftInput,
  savePersistedState,
  upsertArticle,
  upsertPlatform,
} from './utils/storage';
import { ParticleFieldCanvas } from './components/ParticleFieldCanvas';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { WorksView } from './components/WorksView';
import { JournalView } from './components/JournalView';
import { ArticleReaderView } from './components/ArticleReaderView';
import { MarkdownStudio } from './components/MarkdownStudio';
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
  const [articles, setArticles] = useState<Article[]>(initialState.articles);
  const [platforms, setPlatforms] = useState<SocialPlatform[]>(initialState.platforms);
  const [particleMode, setParticleMode] = useState<ParticleMode>(initialState.particleMode);

  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [activeArticleId, setActiveArticleId] = useState<string>(
    initialState.articles[0]?.id ?? '',
  );
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [warpTrigger, setWarpTrigger] = useState<number>(0);

  useEffect(() => {
    savePersistedState({ articles, platforms, particleMode });
  }, [articles, platforms, particleMode]);

  const navigateTo = (nextRoute: AppRoute) => {
    if (nextRoute !== route) {
      setWarpTrigger((n) => n + 1);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReadArticle = (articleId: string) => {
    setActiveArticleId(articleId);
    setWarpTrigger((n) => n + 1);
    setRoute('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenNewArticle = () => {
    setEditingArticleId(null);
    navigateTo('studio');
  };

  const handleEditArticle = (articleId: string) => {
    setEditingArticleId(articleId);
    navigateTo('studio');
  };

  const handleSaveArticle = (input: ArticleDraftInput) => {
    const { articles: nextArticles, saved } = upsertArticle(articles, input);
    setArticles(nextArticles);
    setEditingArticleId(null);
    if (saved.status === 'published') {
      setActiveArticleId(saved.id);
      setWarpTrigger((n) => n + 1);
      setRoute('article');
    } else {
      navigateTo('journal');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteArticle = (articleId: string) => {
    const next = deleteArticleById(articles, articleId);
    setArticles(next);
    if (activeArticleId === articleId) {
      setActiveArticleId(next[0]?.id ?? '');
    }
  };

  const handleSavePlatform = (input: PlatformDraftInput) => {
    const { platforms: next } = upsertPlatform(platforms, input);
    setPlatforms(next);
  };

  const handleDeletePlatform = (id: string) => {
    setPlatforms((prev) => deletePlatformById(prev, id));
  };

  const activeArticle =
    articles.find((a) => a.id === activeArticleId) ?? articles[0] ?? null;

  const editingArticle =
    editingArticleId ? articles.find((a) => a.id === editingArticleId) ?? null : null;

  const relatedArticles = activeArticle
    ? articles
        .filter((a) => a.id !== activeArticle.id && a.status === 'published')
        .slice(0, 2)
    : [];

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-route={route}
        className="relative min-h-screen bg-[#050507] text-[#F1F5F9] flex flex-col"
      >
        {/* Interactive 3D Particle Field Background */}
        <ParticleFieldCanvas mode={particleMode} warpTrigger={warpTrigger} />

        {/* Fixed 3-Zone Top Navigation */}
        <Navbar
          activeRoute={route}
          onNavigate={navigateTo}
          onOpenNewArticle={handleOpenNewArticle}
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
              className="pointer-events-none fixed left-0 top-16 z-40 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-[#38BDF8] to-white"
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
                  articles={articles}
                  platforms={platforms}
                  particleMode={particleMode}
                  onChangeParticleMode={setParticleMode}
                  onSelectWork={setSelectedWork}
                  onReadArticle={handleReadArticle}
                  onNavigate={navigateTo}
                />
              </motion.div>
            )}

            {route === 'works' && (
              <motion.div key="works" {...PAGE_TRANSITION}>
                <WorksView works={SEED_WORKS} onSelectWork={setSelectedWork} />
              </motion.div>
            )}

            {route === 'journal' && (
              <motion.div key="journal" {...PAGE_TRANSITION}>
                <JournalView
                  articles={articles}
                  onReadArticle={handleReadArticle}
                  onEditArticle={handleEditArticle}
                  onDeleteArticle={handleDeleteArticle}
                  onCreateNew={handleOpenNewArticle}
                />
              </motion.div>
            )}

            {route === 'article' && activeArticle && (
              <motion.div key={`article-${activeArticle.id}`} {...PAGE_TRANSITION}>
                <ArticleReaderView
                  article={activeArticle}
                  relatedArticles={relatedArticles}
                  onBack={() => navigateTo('journal')}
                  onEdit={handleEditArticle}
                  onReadArticle={handleReadArticle}
                />
              </motion.div>
            )}

            {route === 'studio' && (
              <motion.div key={`studio-${editingArticleId ?? 'new'}`} {...PAGE_TRANSITION}>
                <MarkdownStudio
                  editingArticle={editingArticle}
                  onSaveArticle={handleSaveArticle}
                  onCancel={() => navigateTo(editingArticle ? 'article' : 'journal')}
                />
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
