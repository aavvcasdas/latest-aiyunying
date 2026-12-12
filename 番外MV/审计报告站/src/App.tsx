import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { FilePanel, Files, type OpenFile } from './Files';
import { currentPage, Rail, ReportHero, TopBar } from './Navigation';
import { Changes, Guide, LocalCheck, Questions, RuleReview, Verification } from './Sections';
import { projectFiles, type FileEntry } from './data/report';

function isLight() {
  try { return localStorage.getItem('astra-audit-tone') === 'light'; } catch { return false; }
}

export default function App() {
  const [page, setPage] = useState(currentPage);
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(isLight);
  const [panel, setPanel] = useState<{ file: FileEntry; list: FileEntry[] } | null>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openFile: OpenFile = (file, list = projectFiles) => setPanel({ file, list });

  useLayoutEffect(() => {
    const tone = light ? 'light' : 'dark';
    document.documentElement.dataset.tone = tone;
    try { localStorage.setItem('astra-audit-tone', tone); } catch { /* Storage is optional in offline viewers. */ }
  }, [light]);

  useEffect(() => {
    const changePage = () => {
      setPage(currentPage());
      setPanel(null);
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };
    const resize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener('hashchange', changePage);
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('hashchange', changePage);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className={`shell min-h-screen ${compact ? 'collapsed' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <Rail page={page} compact={compact} opened={menuOpen} close={closeMenu} toggleWidth={() => setCompact(!compact)} />
        <div className="workspace" inert={menuOpen}>
          <TopBar light={light} toggleTheme={() => setLight(!light)} toggleMenu={() => setMenuOpen(true)} />
          <motion.main key={page} initial={{ opacity: 0.35 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
            {page === 'report' && <><ReportHero/><Files openFile={openFile}/></>}
            {page !== 'report' && (
              <div className="page-body">
                {page === 'rules' && <RuleReview openFile={openFile}/>}
                {page === 'changes' && <Changes openFile={openFile}/>}
                {page === 'questions' && <Questions openFile={openFile}/>}
                {page === 'verification' && <Verification />}
                {page === 'local' && <LocalCheck />}
                {page === 'guide' && <Guide />}
              </div>
            )}
          </motion.main>
        </div>
        {panel && <FilePanel {...panel} openFile={openFile} close={() => setPanel(null)}/>}
      </div>
    </MotionConfig>
  );
}
