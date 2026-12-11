import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import InternshipSection from './components/InternshipSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsSection from './components/CertificationsSection';
import StrengthsSection from './components/StrengthsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { ProjectModal, SocialNoticeModal } from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';

type ThemeMode = 'dark' | 'light';
type NoticeType = 'github-project' | 'github' | 'linkedin' | null;

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [noticeType, setNoticeType] = useState<NoticeType>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('lediya-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#070D1F] dark:text-slate-100">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      <main className="no-print">
        <HeroSection
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenSocialNotice={(platform) => setNoticeType(platform)}
        />
        <AboutSection />
        <SkillsSection />
        <InternshipSection />
        <ProjectsSection
          onOpenProjectModal={() => setProjectModalOpen(true)}
          onOpenGitHubNotice={() => setNoticeType('github-project')}
        />
        <CertificationsSection />
        <StrengthsSection />
        <ContactSection onOpenSocialNotice={(platform) => setNoticeType(platform)} />
      </main>

      <Footer
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenSocialNotice={(platform) => setNoticeType(platform)}
      />

      <ProjectModal
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />

      <SocialNoticeModal
        noticeType={noticeType}
        onClose={() => setNoticeType(null)}
      />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
