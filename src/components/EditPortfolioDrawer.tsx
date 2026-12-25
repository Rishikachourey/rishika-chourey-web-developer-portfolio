import { useEffect, useState } from 'react';
import {
  Download,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/defaultPortfolio';
import type {
  PortfolioData,
  ProjectCategory,
  ProjectItem,
  SavedInquiry,
  ServiceItem,
  SkillItem,
} from '../types/portfolio';
import { createItemId, parsePortfolioJson } from '../utils/portfolio';

export type EditorTab = 'profile' | 'projects' | 'services' | 'inquiries';

interface EditPortfolioDrawerProps {
  isOpen: boolean;
  initialTab: EditorTab;
  initialProjectId?: string | null;
  data: PortfolioData;
  inquiries: SavedInquiry[];
  onClose: () => void;
  onSave: (nextData: PortfolioData) => void;
  onResetDefaults: () => void;
  onClearInquiries: () => void;
}

const EDITABLE_CATEGORIES = PROJECT_CATEGORIES.filter(
  (c): c is Exclude<ProjectCategory, 'All'> => c !== 'All'
);

const INPUT_CLASS =
  'w-full px-3 py-2 text-sm bg-white text-[#111111] placeholder:text-[#71717A] border border-[#D4D4D8] rounded-lg focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/12 focus:outline-none transition-colors';

const LABEL_CLASS = 'block text-xs font-semibold text-[#111111] mb-1';

export function EditPortfolioDrawer({
  isOpen,
  initialTab,
  initialProjectId,
  data,
  inquiries,
  onClose,
  onSave,
  onResetDefaults,
  onClearInquiries,
}: EditPortfolioDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>(initialTab);
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    initialProjectId ?? data.projects[0]?.id ?? null
  );
  const [importError, setImportError] = useState<string>('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setDraft(data);
    setActiveTab(initialTab);
    setSelectedProjectId(initialProjectId ?? data.projects[0]?.id ?? null);
    setImportError('');
    setConfirmReset(false);
  }, [isOpen, initialTab, initialProjectId, data]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateProfile = <K extends keyof PortfolioData['profile']>(
    field: K,
    value: PortfolioData['profile'][K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value,
        ...(field === 'phone' || field === 'whatsapp'
          ? { isPhonePlaceholder: false }
          : {}),
      },
    }));
  };

  const selectedProject =
    draft.projects.find((p) => p.id === selectedProjectId) ?? null;

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const handleAddProject = () => {
    const newId = createItemId('site', 'new-website');
    const newProject: ProjectItem = {
      id: newId,
      title: 'New Client Website',
      url: 'https://example.com/',
      category: 'Business Sites',
      year: String(new Date().getFullYear()),
      clientType: 'Client Project',
      shortDescription: 'Short summary explaining what this website achieves.',
      fullDescription:
        'Describe the client goals, features you built, and how it helps their business grow.',
      techStack: ['React.js', 'PHP'],
      highlights: ['Mobile-responsive design', 'Fast load speed'],
      image: '',
    };
    setDraft((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
    setSelectedProjectId(newId);
    setActiveTab('projects');
  };

  const handleDeleteProject = (id: string) => {
    setDraft((prev) => {
      const next = prev.projects.filter((p) => p.id !== id);
      if (selectedProjectId === id) {
        setSelectedProjectId(next[0]?.id ?? null);
      }
      return { ...prev, projects: next };
    });
  };

  const updateService = (id: string, patch: Partial<ServiceItem>) => {
    setDraft((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const handleAddService = () => {
    const nextIdx = String(draft.services.length + 1).padStart(2, '0');
    const newService: ServiceItem = {
      id: createItemId('svc', 'service'),
      index: nextIdx,
      title: 'New Web Service',
      description: 'Describe what is included in this service.',
      deliverables: 'Responsive UI & launch support',
      startingTimeline: '1–2 weeks',
    };
    setDraft((prev) => ({ ...prev, services: [...prev.services, newService] }));
  };

  const handleDeleteService = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      services: prev.services
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, index: String(idx + 1).padStart(2, '0') })),
    }));
  };

  const updateSkill = (id: string, patch: Partial<SkillItem>) => {
    setDraft((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const handleAddSkill = () => {
    const newSkill: SkillItem = {
      id: createItemId('skill', 'tech'),
      name: 'New Technology',
      group: 'Frontend',
      summary: 'How you use this technology for client websites.',
    };
    setDraft((prev) => ({ ...prev, skills: [...prev.skills, newSkill] }));
  };

  const handleDeleteSkill = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-details.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parsePortfolioJson(result);
      if (!parsed) {
        setImportError('Invalid portfolio JSON file. Please export a valid backup first.');
        return;
      }
      setImportError('');
      setDraft(parsed);
      setSelectedProjectId(parsed.projects[0]?.id ?? null);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleSave = () => {
    onSave(draft);
    onClose();
  };

  const tabs: { id: EditorTab; label: string }[] = [
    { id: 'profile', label: 'Profile & Contact' },
    { id: 'projects', label: `Websites (${draft.projects.length})` },
    { id: 'services', label: 'Services & Skills' },
    { id: 'inquiries', label: `Inquiries (${inquiries.length})` },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-full bg-[#FAFAFA] flex flex-col shadow-2xl border-l border-[#D4D4D8] animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E5E7EB] bg-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2
              id="editor-drawer-title"
              className="font-display text-xl font-bold tracking-tight text-[#0A0A0A]"
            >
              Edit Portfolio Details
            </h2>
            <p className="text-xs text-[#52525B] mt-0.5">
              Changes save in your browser and update the page immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="sculpt-btn w-10 h-10 border border-[#D4D4D8] flex items-center justify-center text-[#111111] hover:bg-[#F4F4F5] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pt-3 border-b border-[#E5E7EB] flex items-center gap-1 overflow-x-auto shrink-0 bg-[#F4F4F5]">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#111111] text-[#111111]'
                    : 'border-transparent text-[#52525B] hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="edit-name" className={LABEL_CLASS}>
                    Full Name
                  </label>
                  <input
                    id="edit-name"
                    type="text"
                    value={draft.profile.name}
                    onChange={(e) => updateProfile('name', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="edit-response" className={LABEL_CLASS}>
                    Reply Time Label
                  </label>
                  <input
                    id="edit-response"
                    type="text"
                    value={draft.profile.responseTime}
                    onChange={(e) => updateProfile('responseTime', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-kicker" className={LABEL_CLASS}>
                  Hero Subtitle Line
                </label>
                <input
                  id="edit-kicker"
                  type="text"
                  value={draft.profile.heroKicker}
                  onChange={(e) => updateProfile('heroKicker', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="edit-headline" className={LABEL_CLASS}>
                  Main Headline
                </label>
                <input
                  id="edit-headline"
                  type="text"
                  value={draft.profile.heroHeadline}
                  onChange={(e) => updateProfile('heroHeadline', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="edit-summary" className={LABEL_CLASS}>
                  Introduction Bio
                </label>
                <textarea
                  id="edit-summary"
                  rows={3}
                  value={draft.profile.heroSummary}
                  onChange={(e) => updateProfile('heroSummary', e.target.value)}
                  className={`${INPUT_CLASS} resize-y`}
                />
              </div>

              <div className="pt-3 border-t border-[#E5E7EB]">
                <h3 className="text-sm font-bold text-[#0A0A0A] mb-3">
                  Direct Contact Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="edit-whatsapp" className={LABEL_CLASS}>
                      WhatsApp Number (with country code)
                    </label>
                    <input
                      id="edit-whatsapp"
                      type="tel"
                      value={draft.profile.whatsapp}
                      onChange={(e) => updateProfile('whatsapp', e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className={`${INPUT_CLASS} font-mono`}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-phone" className={LABEL_CLASS}>
                      Direct Call Phone Number
                    </label>
                    <input
                      id="edit-phone"
                      type="tel"
                      value={draft.profile.phone}
                      onChange={(e) => updateProfile('phone', e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className={`${INPUT_CLASS} font-mono`}
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="edit-email" className={LABEL_CLASS}>
                      Email Address
                    </label>
                    <input
                      id="edit-email"
                      type="email"
                      value={draft.profile.email}
                      onChange={(e) => updateProfile('email', e.target.value)}
                      className={`${INPUT_CLASS} font-mono`}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-location" className={LABEL_CLASS}>
                      Location
                    </label>
                    <input
                      id="edit-location"
                      type="text"
                      value={draft.profile.location}
                      onChange={(e) => updateProfile('location', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="edit-availability" className={LABEL_CLASS}>
                    Availability Note
                  </label>
                  <input
                    id="edit-availability"
                    type="text"
                    value={draft.profile.availability}
                    onChange={(e) => updateProfile('availability', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-[#52525B]">
                  Select a website to edit or add a new live link.
                </p>
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="sculpt-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#111111] hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Website
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {draft.projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProjectId(p.id)}
                    className={`sculpt-btn px-3 py-1.5 text-xs font-semibold border transition-colors ${
                      selectedProjectId === p.id
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#52525B] border-[#D4D4D8] hover:text-[#111111]'
                    }`}
                  >
                    {p.title}
                  </button>
                ))}
              </div>

              {selectedProject ? (
                <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                      Editing: {selectedProject.title}
                    </h3>
                    {draft.projects.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(selectedProject.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-md transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="proj-title" className={LABEL_CLASS}>
                        Website Name
                      </label>
                      <input
                        id="proj-title"
                        type="text"
                        value={selectedProject.title}
                        onChange={(e) =>
                          updateProject(selectedProject.id, { title: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="proj-year" className={LABEL_CLASS}>
                        Year
                      </label>
                      <input
                        id="proj-year"
                        type="text"
                        value={selectedProject.year}
                        onChange={(e) =>
                          updateProject(selectedProject.id, { year: e.target.value })
                        }
                        className={`${INPUT_CLASS} font-mono`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="proj-url" className={LABEL_CLASS}>
                      Live Website URL
                    </label>
                    <input
                      id="proj-url"
                      type="url"
                      value={selectedProject.url}
                      onChange={(e) =>
                        updateProject(selectedProject.id, { url: e.target.value })
                      }
                      placeholder="https://yourclient.com/"
                      className={`${INPUT_CLASS} font-mono`}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="proj-cat" className={LABEL_CLASS}>
                        Category
                      </label>
                      <select
                        id="proj-cat"
                        value={selectedProject.category}
                        onChange={(e) =>
                          updateProject(selectedProject.id, {
                            category: e.target.value as Exclude<ProjectCategory, 'All'>,
                          })
                        }
                        className={INPUT_CLASS}
                      >
                        {EDITABLE_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="proj-client" className={LABEL_CLASS}>
                        Industry / Type
                      </label>
                      <input
                        id="proj-client"
                        type="text"
                        value={selectedProject.clientType}
                        onChange={(e) =>
                          updateProject(selectedProject.id, {
                            clientType: e.target.value,
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="proj-short" className={LABEL_CLASS}>
                      Short Card Description
                    </label>
                    <textarea
                      id="proj-short"
                      rows={2}
                      value={selectedProject.shortDescription}
                      onChange={(e) =>
                        updateProject(selectedProject.id, {
                          shortDescription: e.target.value,
                        })
                      }
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>

                  <div>
                    <label htmlFor="proj-full" className={LABEL_CLASS}>
                      Detailed Description (shown in modal)
                    </label>
                    <textarea
                      id="proj-full"
                      rows={3}
                      value={selectedProject.fullDescription}
                      onChange={(e) =>
                        updateProject(selectedProject.id, {
                          fullDescription: e.target.value,
                        })
                      }
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>

                  <div>
                    <label htmlFor="proj-tech" className={LABEL_CLASS}>
                      Technologies (comma-separated)
                    </label>
                    <input
                      id="proj-tech"
                      type="text"
                      value={selectedProject.techStack.join(', ')}
                      onChange={(e) =>
                        updateProject(selectedProject.id, {
                          techStack: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      placeholder="React.js, PHP, CodeIgniter 3"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="proj-highlights" className={LABEL_CLASS}>
                      Key Highlights (one per line)
                    </label>
                    <textarea
                      id="proj-highlights"
                      rows={3}
                      value={selectedProject.highlights.join('\n')}
                      onChange={(e) =>
                        updateProject(selectedProject.id, {
                          highlights: e.target.value
                            .split('\n')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>

                  <div>
                    <label htmlFor="proj-img" className={LABEL_CLASS}>
                      Cover Image URL (leave blank for clean default tile)
                    </label>
                    <input
                      id="proj-img"
                      type="text"
                      value={selectedProject.image}
                      onChange={(e) =>
                        updateProject(selectedProject.id, { image: e.target.value })
                      }
                      className={`${INPUT_CLASS} text-xs font-mono`}
                    />
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#52525B]">No websites yet. Click Add Website.</p>
              )}
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-8">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A]">Services</h3>
                  <button
                    type="button"
                    onClick={handleAddService}
                    className="sculpt-btn inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#111111] border border-[#D4D4D8] bg-white hover:bg-[#F4F4F5]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Service
                  </button>
                </div>
                <div className="space-y-4">
                  {draft.services.map((service) => (
                    <div
                      key={service.id}
                      className="p-4 rounded-xl border border-[#E4E4E7] bg-[#F4F4F5]/75 space-y-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          aria-label={`Service ${service.index} title`}
                          value={service.title}
                          onChange={(e) =>
                            updateService(service.id, { title: e.target.value })
                          }
                          className={`${INPUT_CLASS} flex-1 font-medium`}
                        />
                        <input
                          type="text"
                          aria-label={`Service ${service.index} timeline`}
                          value={service.startingTimeline}
                          onChange={(e) =>
                            updateService(service.id, {
                              startingTimeline: e.target.value,
                            })
                          }
                          className="w-28 px-2.5 py-2 text-xs font-mono bg-white text-[#111111] border border-[#D4D4D8] rounded-lg focus:border-[#111111] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteService(service.id)}
                          aria-label={`Remove ${service.title}`}
                          className="p-1.5 text-red-700 hover:bg-red-50 rounded-md"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        aria-label={`Service ${service.index} description`}
                        value={service.description}
                        onChange={(e) =>
                          updateService(service.id, { description: e.target.value })
                        }
                        className={`${INPUT_CLASS} text-xs resize-y`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB]">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                    Technologies
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="sculpt-btn inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#111111] border border-[#D4D4D8] bg-white hover:bg-[#F4F4F5]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Tech
                  </button>
                </div>
                <div className="space-y-3">
                  {draft.skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-3.5 rounded-xl border border-[#E4E4E7] bg-[#F4F4F5]/75 flex flex-col gap-2"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          aria-label="Technology name"
                          value={skill.name}
                          onChange={(e) =>
                            updateSkill(skill.id, { name: e.target.value })
                          }
                          className={`${INPUT_CLASS} flex-1 font-medium`}
                        />
                        <select
                          aria-label="Technology group"
                          value={skill.group}
                          onChange={(e) =>
                            updateSkill(skill.id, {
                              group: e.target.value as SkillItem['group'],
                            })
                          }
                          className="px-2.5 py-2 text-xs bg-white text-[#111111] border border-[#D4D4D8] rounded-lg focus:border-[#111111] focus:outline-none"
                        >
                          <option value="Frontend">Frontend</option>
                          <option value="Backend">Backend</option>
                          <option value="CMS & Commerce">CMS & Commerce</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteSkill(skill.id)}
                          aria-label={`Remove ${skill.name}`}
                          className="p-1.5 text-red-700 hover:bg-red-50 rounded-md"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        aria-label="Technology summary"
                        value={skill.summary}
                        onChange={(e) =>
                          updateSkill(skill.id, { summary: e.target.value })
                        }
                        className={`${INPUT_CLASS} text-xs`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                    Saved Client Inquiries ({inquiries.length})
                  </h3>
                  {inquiries.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearInquiries}
                      className="text-xs font-semibold text-red-700 hover:underline"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {inquiries.length === 0 ? (
                  <p className="text-sm text-[#52525B] p-6 rounded-xl border border-[#E4E4E7] bg-white text-center">
                    No form submissions yet. Inquiries submitted through the Contact section will appear here.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="p-4 rounded-xl border border-[#E4E4E7] bg-white space-y-1.5 shadow-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#0A0A0A]">
                            {inq.name}
                          </span>
                          <span className="text-xs font-mono text-[#71717A]">
                            {new Date(inq.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-xs text-[#52525B]">
                          {inq.email}
                          {inq.phone ? ` · ${inq.phone}` : ''} · {inq.service}
                        </p>
                        <p className="text-sm text-[#111111] pt-1">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-5 border-t border-[#E5E7EB] space-y-3">
                <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                  Backup & Reset
                </h3>
                <p className="text-xs text-[#52525B]">
                  Export your edited portfolio as JSON to keep a backup or load it on another device.
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="sculpt-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111111] bg-white hover:bg-[#F4F4F5] border border-[#D4D4D8] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Export JSON
                  </button>
                  <label className="sculpt-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111111] bg-white hover:bg-[#F4F4F5] border border-[#D4D4D8] cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    Import JSON
                    <input
                      type="file"
                      accept="application/json,.json"
                      onChange={handleImportJson}
                      className="sr-only"
                    />
                  </label>
                  {confirmReset ? (
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefaults();
                        setConfirmReset(false);
                        onClose();
                      }}
                      className="sculpt-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 transition-colors"
                    >
                      Confirm Reset
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="sculpt-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-red-700 bg-white hover:bg-red-50 border border-red-200 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Reset Defaults
                    </button>
                  )}
                </div>
                {importError && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {importError}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#E5E7EB] bg-[#F4F4F5] flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-[#52525B] hover:text-[#111111] transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="btn-flow sculpt-btn inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] transition-colors shadow-md whitespace-nowrap shrink-0"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
