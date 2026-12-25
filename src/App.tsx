import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import {
  EditPortfolioDrawer,
  type EditorTab,
} from './components/EditPortfolioDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { WorkSection } from './components/WorkSection';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import type { PortfolioData, ProjectItem, SavedInquiry } from './types/portfolio';
import {
  clearPortfolioData,
  loadPortfolioData,
  loadSavedInquiries,
  saveInquiries,
  savePortfolioData,
} from './utils/storage';

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => loadPortfolioData());
  const [inquiries, setInquiries] = useState<SavedInquiry[]>(() => loadSavedInquiries());
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [editorState, setEditorState] = useState<{
    open: boolean;
    tab: EditorTab;
    projectId: string | null;
  }>({ open: false, tab: 'profile', projectId: null });
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.title = `${portfolio.profile.name} — Web Developer Portfolio`;
  }, [portfolio.profile.name]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleSavePortfolio = (nextData: PortfolioData) => {
    setPortfolio(nextData);
    savePortfolioData(nextData);
    setToast('Portfolio details saved.');
  };

  const handleResetDefaults = () => {
    clearPortfolioData();
    setPortfolio(DEFAULT_PORTFOLIO);
    setToast('Portfolio restored to default details.');
  };

  const handleInquirySubmitted = (inquiry: SavedInquiry) => {
    setInquiries((prev) => {
      const next = [inquiry, ...prev];
      saveInquiries(next);
      return next;
    });
    setToast('Inquiry saved. Ready to send via WhatsApp or Email.');
  };

  const handleClearInquiries = () => {
    setInquiries([]);
    saveInquiries([]);
    setToast('Saved inquiries cleared.');
  };

  const scrollToContactWithService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openEditor = (tab: EditorTab = 'profile', projectId: string | null = null) => {
    setEditorState({ open: true, tab, projectId });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111111]">
      <Header name={portfolio.profile.name} />

      <main className="flex-1">
        <HeroSection
          profile={portfolio.profile}
          projectCount={portfolio.projects.length}
          serviceCount={portfolio.services.length}
          skillCount={portfolio.skills.length}
          onOpenEditor={() => openEditor('profile')}
        />

        <MarqueeRibbon items={portfolio.skills.map((s) => s.name)} />

        <WorkSection
          projects={portfolio.projects}
          onSelectProject={(project) => setSelectedProject(project)}
          onEditProject={(projectId) => openEditor('projects', projectId)}
          onAddProject={() => openEditor('projects')}
        />

        <SkillsSection skills={portfolio.skills} />

        <ServicesSection
          services={portfolio.services}
          onInquireService={scrollToContactWithService}
        />

        <ContactSection
          profile={portfolio.profile}
          services={portfolio.services}
          preselectedService={preselectedService}
          onInquirySubmitted={handleInquirySubmitted}
          onOpenProfileEditor={() => openEditor('profile')}
        />
      </main>

      <Footer
        profile={portfolio.profile}
        onOpenEditor={() => openEditor('profile')}
      />

      <ProjectModal
        project={selectedProject}
        ownerName={portfolio.profile.name}
        ownerWhatsapp={portfolio.profile.whatsapp}
        onClose={() => setSelectedProject(null)}
        onEdit={(projectId) => openEditor('projects', projectId)}
        onDiscussSimilar={() => scrollToContactWithService('Custom Website / Other')}
      />

      <EditPortfolioDrawer
        isOpen={editorState.open}
        initialTab={editorState.tab}
        initialProjectId={editorState.projectId}
        data={portfolio}
        inquiries={inquiries}
        onClose={() => setEditorState((prev) => ({ ...prev, open: false }))}
        onSave={handleSavePortfolio}
        onResetDefaults={handleResetDefaults}
        onClearInquiries={handleClearInquiries}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="sculpt-btn fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-3 bg-[#111111] border border-[#3F3F46] text-white text-sm font-medium shadow-xl animate-modal-in"
        >
          <Check className="w-4 h-4 text-[#D4D4D8]" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
