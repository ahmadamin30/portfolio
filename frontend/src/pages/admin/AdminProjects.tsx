import React, { useState, useEffect, useRef } from 'react';
import {
  Briefcase,
  Plus,
  Pencil,
  Trash2,
  Star,
  ArrowUp,
  ArrowDown,
  ExternalLink,
  Github,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  X,
  Check,
} from 'lucide-react';
import api from '../../services/api';
import { resolveAssetUrl } from '../../lib/media';

export interface ProjectData {
  id: number;
  titleAr: string;
  titleEn: string;
  titleTr: string;
  descriptionAr: string;
  descriptionEn: string;
  descriptionTr: string;
  imageUrl: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
  tags: string[];
  isFeatured: boolean;
  orderIndex: number;
  createdAt?: string;
}

interface ParsedProjectMetadata {
  role: string;
  year: string;
  isPublished: boolean;
  cleanTags: string[];
}

interface ProjectsCopywriting {
  titleEn: string;
  titleAr: string;
  titleTr: string;
}

export const AdminProjects: React.FC = () => {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [displayLanguage, setDisplayLanguage] = useState<'en' | 'ar' | 'tr'>('en');

  const [copywriting, setCopywriting] = useState<ProjectsCopywriting>({
    titleEn: 'Projects',
    titleAr: 'المشاريع',
    titleTr: 'Projeler',
  });
  const [savingCopywriting, setSavingCopywriting] = useState<boolean>(false);

  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [modalTab, setModalTab] = useState<'en' | 'ar' | 'tr'>('en');
  const [submittingModal, setSubmittingModal] = useState<boolean>(false);
  const [uploadingImage, setUploadingImage] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    titleEn: '',
    titleAr: '',
    titleTr: '',
    descriptionEn: '',
    descriptionAr: '',
    descriptionTr: '',
    imageUrl: '',
    role: 'Full-Stack Engineer',
    year: new Date().getFullYear().toString(),
    liveUrl: '',
    githubUrl: '',
    tagInput: '',
    tags: [] as string[],
    isFeatured: false,
    isPublished: true,
  });

  const notify = (type: 'success' | 'error', message: string): void => {
    setNotification({ type, message });
    window.setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr));
    }, 4000);
  };

  const parseProjectMetadata = (tags: unknown, createdAt?: string): ParsedProjectMetadata => {
    let role = 'Full-Stack Engineer';
    let year = createdAt ? new Date(createdAt).getFullYear().toString() : '2025';
    let isPublished = true;
    const cleanTags: string[] = [];

    const normalizedTags = Array.isArray(tags) ? tags.map((t) => String(t)) : [];

    normalizedTags.forEach((tag) => {
      if (tag.startsWith('role:')) {
        role = tag.replace('role:', '').trim() || role;
      } else if (tag.startsWith('year:')) {
        year = tag.replace('year:', '').trim() || year;
      } else if (tag === 'status:draft') {
        isPublished = false;
      } else if (tag === 'status:published') {
        isPublished = true;
      } else {
        cleanTags.push(tag);
      }
    });

    return { role, year, isPublished, cleanTags };
  };

  const fetchData = async (): Promise<void> => {
    try {
      setLoading(true);
      const [projectsRes, settingsRes] = await Promise.all([
        api.get('/projects'),
        api.get('/settings'),
      ]);

      if (Array.isArray(projectsRes.data?.data)) {
        const sorted = [...(projectsRes.data.data as ProjectData[])].sort(
          (a, b) => a.orderIndex - b.orderIndex
        );
        setProjects(sorted);
      }

      const projectsCopy = settingsRes.data?.data?.sectionCopywriting?.projects;
      if (projectsCopy && typeof projectsCopy === 'object') {
        setCopywriting({
          titleEn: projectsCopy.titleEn || 'Projects',
          titleAr: projectsCopy.titleAr || 'المشاريع',
          titleTr: projectsCopy.titleTr || 'Projeler',
        });
      }
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to load projects.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);

  const handleSaveCopywriting = async (): Promise<void> => {
    try {
      setSavingCopywriting(true);
      await api.patch('/settings/copywriting', {
        section: 'projects',
        data: {
          titleEn: copywriting.titleEn.trim(),
          titleAr: copywriting.titleAr.trim(),
          titleTr: copywriting.titleTr.trim(),
        },
      });
      notify('success', 'Projects section heading saved.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save heading.');
    } finally {
      setSavingCopywriting(false);
    }
  };

  const handleToggleFeatured = async (project: ProjectData): Promise<void> => {
    const nextFeatured = !project.isFeatured;
    setProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, isFeatured: nextFeatured } : p))
    );
    try {
      await api.put(`/projects/${project.id}`, { isFeatured: nextFeatured });
      notify('success', nextFeatured ? 'Marked as featured.' : 'Removed from featured.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to update featured flag.');
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? { ...p, isFeatured: !nextFeatured } : p))
      );
    }
  };

  const handleTogglePublished = async (project: ProjectData): Promise<void> => {
    const meta = parseProjectMetadata(project.tags, project.createdAt);
    const nextPublished = !meta.isPublished;
    const nextTags = [
      ...meta.cleanTags,
      `role:${meta.role}`,
      `year:${meta.year}`,
      nextPublished ? 'status:published' : 'status:draft',
    ];

    setProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, tags: nextTags } : p))
    );
    try {
      await api.put(`/projects/${project.id}`, { tags: nextTags });
      notify('success', nextPublished ? 'Project published.' : 'Project set to draft.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to update publish status.');
      void fetchData();
    }
  };

  const handleReorder = async (index: number, direction: 'up' | 'down'): Promise<void> => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const next = [...projects];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);

    const indexed = next.map((p, idx) => ({ ...p, orderIndex: idx }));
    setProjects(indexed);

    try {
      await Promise.all([
        api.put(`/projects/${indexed[index].id}`, { orderIndex: index }),
        api.put(`/projects/${indexed[targetIndex].id}`, { orderIndex: targetIndex }),
      ]);
      notify('success', 'Project order saved.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to reorder projects.');
      void fetchData();
    }
  };

  const handleDeleteProject = async (id: number): Promise<void> => {
    if (!window.confirm('Delete this project permanently?')) return;
    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify('success', 'Project deleted.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete project.');
    }
  };

  const handleOpenCreateModal = (): void => {
    setEditingProjectId(null);
    setFormData({
      titleEn: '',
      titleAr: '',
      titleTr: '',
      descriptionEn: '',
      descriptionAr: '',
      descriptionTr: '',
      imageUrl: '',
      role: 'Full-Stack Engineer',
      year: new Date().getFullYear().toString(),
      liveUrl: '',
      githubUrl: '',
      tagInput: '',
      tags: ['React', 'TypeScript', 'Node.js'],
      isFeatured: false,
      isPublished: true,
    });
    setModalTab('en');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (project: ProjectData): void => {
    const meta = parseProjectMetadata(project.tags, project.createdAt);
    setEditingProjectId(project.id);
    setFormData({
      titleEn: project.titleEn || '',
      titleAr: project.titleAr || '',
      titleTr: project.titleTr || '',
      descriptionEn: project.descriptionEn || '',
      descriptionAr: project.descriptionAr || '',
      descriptionTr: project.descriptionTr || '',
      imageUrl: project.imageUrl || '',
      role: meta.role,
      year: meta.year,
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      tagInput: '',
      tags: meta.cleanTags,
      isFeatured: project.isFeatured,
      isPublished: meta.isPublished,
    });
    setModalTab('en');
    setIsModalOpen(true);
  };

  const handleUploadImage = async (file: File): Promise<void> => {
    const fd = new FormData();
    fd.append('file', file);
    try {
      setUploadingImage(true);
      const res = await api.post('/settings/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const url = res.data?.data?.url;
      if (url) {
        setFormData((prev) => ({ ...prev, imageUrl: url }));
        notify('success', 'Cover image uploaded.');
      }
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleAddTag = (): void => {
    const tag = formData.tagInput.trim();
    if (!tag) return;
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags : [...prev.tags, tag],
      tagInput: '',
    }));
  };

  const handleRemoveTag = (tagToRemove: string): void => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tagToRemove),
    }));
  };

  const handleSubmitModal = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    const fallbackTitle =
      formData.titleEn.trim() || formData.titleAr.trim() || formData.titleTr.trim();
    if (!fallbackTitle) {
      notify('error', 'Please enter a project title in at least one language.');
      return;
    }
    if (!formData.imageUrl.trim()) {
      notify('error', 'Please upload or enter a cover image URL.');
      return;
    }

    const encodedTags = [
      ...formData.tags,
      `role:${formData.role.trim() || 'Full-Stack Engineer'}`,
      `year:${formData.year.trim() || new Date().getFullYear().toString()}`,
      formData.isPublished ? 'status:published' : 'status:draft',
    ];

    const fallbackDesc =
      formData.descriptionEn.trim() ||
      formData.descriptionAr.trim() ||
      formData.descriptionTr.trim();

    const payload = {
      titleEn: formData.titleEn.trim() || fallbackTitle,
      titleAr: formData.titleAr.trim() || fallbackTitle,
      titleTr: formData.titleTr.trim() || fallbackTitle,
      descriptionEn: formData.descriptionEn.trim() || fallbackDesc,
      descriptionAr: formData.descriptionAr.trim() || fallbackDesc,
      descriptionTr: formData.descriptionTr.trim() || fallbackDesc,
      imageUrl: formData.imageUrl.trim(),
      liveUrl: formData.liveUrl.trim() || null,
      githubUrl: formData.githubUrl.trim() || null,
      tags: encodedTags,
      isFeatured: formData.isFeatured,
      ...(editingProjectId ? {} : { orderIndex: projects.length }),
    };

    try {
      setSubmittingModal(true);
      if (editingProjectId) {
        const res = await api.put(`/projects/${editingProjectId}`, payload);
        const updated = res.data?.data as ProjectData | undefined;
        if (updated) {
          setProjects((prev) =>
            prev.map((p) => (p.id === editingProjectId ? { ...p, ...updated } : p))
          );
        }
        notify('success', 'Project updated.');
      } else {
        const res = await api.post('/projects', payload);
        const created = res.data?.data as ProjectData | undefined;
        if (created) {
          setProjects((prev) => [...prev, created]);
        }
        notify('success', 'Project created.');
      }
      setIsModalOpen(false);
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save project.');
    } finally {
      setSubmittingModal(false);
    }
  };

  const inputClass =
    'w-full bg-[#09090b] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 transition-colors';

  const modalSuffix = modalTab === 'ar' ? 'Ar' : modalTab === 'tr' ? 'Tr' : 'En';

  return (
    <div className="space-y-6 pb-16">
      {/* Section Heading Card */}
      <div className="bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
          <div>
            <h2 className="text-base font-semibold text-white">Section Heading</h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Displayed above the interactive project showcase list across EN, AR, and TR.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void handleSaveCopywriting()}
            disabled={savingCopywriting}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
          >
            {savingCopywriting ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>{savingCopywriting ? 'Saving...' : 'Save Heading'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">English (EN)</label>
            <input
              type="text"
              value={copywriting.titleEn}
              onChange={(e) => setCopywriting((prev) => ({ ...prev, titleEn: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5 text-right">العربية (AR)</label>
            <input
              type="text"
              dir="rtl"
              value={copywriting.titleAr}
              onChange={(e) => setCopywriting((prev) => ({ ...prev, titleAr: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Türkçe (TR)</label>
            <input
              type="text"
              value={copywriting.titleTr}
              onChange={(e) => setCopywriting((prev) => ({ ...prev, titleTr: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div
          className={`flex items-center gap-3 p-4 rounded-xl border text-sm ${
            notification.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/25 text-rose-300'
          }`}
        >
          {notification.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Projects Table Card */}
      <div className="bg-[#111114] border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold text-white">Projects</h2>
            <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-400 font-mono text-xs">
              {projects.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-[#09090b] border border-white/[0.08] rounded-lg p-1 text-xs">
              {(['en', 'ar', 'tr'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setDisplayLanguage(code)}
                  className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                    displayLanguage === code
                      ? 'bg-white text-[#09090b]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleOpenCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Project</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-16 flex flex-col items-center gap-3">
            <Loader2 className="w-6 h-6 text-zinc-400 animate-spin" />
            <p className="text-xs font-mono text-zinc-500">Loading projects...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="p-16 text-center space-y-2">
            <Briefcase className="w-8 h-8 text-zinc-600 mx-auto" />
            <p className="text-sm font-medium text-zinc-300">No projects in database yet</p>
            <p className="text-xs text-zinc-500">
              Create your first project to override the fallback showcase items.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#09090b]/60 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                  <th className="py-3 px-4 w-24">Order</th>
                  <th className="py-3 px-4">Project</th>
                  <th className="py-3 px-4 text-center w-24">Featured</th>
                  <th className="py-3 px-4 text-center w-28">Status</th>
                  <th className="py-3 px-4 text-right w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {projects.map((project, index) => {
                  const meta = parseProjectMetadata(project.tags, project.createdAt);
                  const displayTitle =
                    displayLanguage === 'ar'
                      ? project.titleAr || project.titleEn
                      : displayLanguage === 'tr'
                        ? project.titleTr || project.titleEn
                        : project.titleEn || project.titleAr;
                  const displayDesc =
                    displayLanguage === 'ar'
                      ? project.descriptionAr || project.descriptionEn
                      : displayLanguage === 'tr'
                        ? project.descriptionTr || project.descriptionEn
                        : project.descriptionEn || project.descriptionAr;

                  return (
                    <tr key={project.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-xs text-zinc-500 w-5">
                            {index + 1}
                          </span>
                          <div className="flex flex-col gap-0.5">
                            <button
                              type="button"
                              onClick={() => void handleReorder(index, 'up')}
                              disabled={index === 0}
                              className="p-0.5 rounded text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleReorder(index, 'down')}
                              disabled={index === projects.length - 1}
                              className="p-0.5 rounded text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-14 h-10 rounded-lg overflow-hidden bg-[#09090b] border border-white/[0.08] shrink-0 flex items-center justify-center">
                            {project.imageUrl ? (
                              <img
                                src={resolveAssetUrl(project.imageUrl)}
                                alt={displayTitle}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Briefcase className="w-4 h-4 text-zinc-600" />
                            )}
                          </div>
                          <div className="min-w-0" dir={displayLanguage === 'ar' ? 'rtl' : 'ltr'}>
                            <span className="font-medium text-white block truncate">
                              {displayTitle}
                            </span>
                            <span className="text-xs text-zinc-500 block truncate max-w-md">
                              {displayDesc}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => void handleToggleFeatured(project)}
                          className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer"
                          title={project.isFeatured ? 'Featured' : 'Mark as featured'}
                        >
                          <Star
                            className={`w-4 h-4 ${
                              project.isFeatured
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-zinc-600 hover:text-zinc-400'
                            }`}
                          />
                        </button>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => void handleTogglePublished(project)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            meta.isPublished
                              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                              : 'bg-white/[0.04] text-zinc-400 border-white/[0.08]'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              meta.isPublished ? 'bg-emerald-400' : 'bg-zinc-500'
                            }`}
                          />
                          <span>{meta.isPublished ? 'Published' : 'Draft'}</span>
                        </button>
                      </td>

                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal(project)}
                            className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.08] cursor-pointer"
                            title="Edit project"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteProject(project.id)}
                            className="p-1.5 text-zinc-400 hover:text-rose-400 rounded-lg hover:bg-rose-500/10 cursor-pointer"
                            title="Delete project"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#111114] border border-white/[0.1] rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">
                {editingProjectId ? 'Edit Project' : 'New Project'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleSubmitModal}
              className="p-6 space-y-5 max-h-[78vh] overflow-y-auto"
            >
              {/* Language Tabs */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Title & Description
                </span>
                <div className="flex gap-1 bg-[#09090b] p-1 rounded-lg border border-white/[0.06]">
                  {(['en', 'ar', 'tr'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setModalTab(code)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        modalTab === code
                          ? 'bg-white text-[#09090b]'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {code === 'en' ? 'EN' : code === 'ar' ? 'AR (RTL)' : 'TR'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4" dir={modalTab === 'ar' ? 'rtl' : 'ltr'}>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Project Title ({modalTab.toUpperCase()}) *
                  </label>
                  <input
                    type="text"
                    value={formData[`title${modalSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`title${modalSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="e.g. VecMenu"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Project Description ({modalTab.toUpperCase()})
                  </label>
                  <textarea
                    rows={3}
                    value={formData[`description${modalSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`description${modalSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="Concise project overview shown in the showcase..."
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Cover Image Upload */}
              <div className="space-y-2">
                <label className="block text-xs font-medium text-zinc-300">
                  Cover Image (Hover Preview) *
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl bg-[#09090b] border border-white/[0.08]">
                  <div className="w-24 h-16 rounded-lg bg-[#111114] border border-white/[0.08] overflow-hidden flex items-center justify-center shrink-0">
                    {formData.imageUrl ? (
                      <img
                        src={resolveAssetUrl(formData.imageUrl)}
                        alt="Cover preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <UploadCloud className="w-5 h-5 text-zinc-600" />
                    )}
                  </div>

                  <div className="flex-1 w-full flex gap-2">
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleUploadImage(file);
                      }}
                    />
                    <input
                      type="text"
                      dir="ltr"
                      value={formData.imageUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))
                      }
                      placeholder="/uploads/... or https://..."
                      className={`${inputClass} text-xs font-mono`}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingImage}
                      className="px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-white flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      {uploadingImage ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <UploadCloud className="w-3.5 h-3.5 text-sky-400" />
                      )}
                      <span>Upload</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* URLs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-1.5">
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Live URL (optional)</span>
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={formData.liveUrl}
                    onChange={(e) => setFormData((prev) => ({ ...prev, liveUrl: e.target.value }))}
                    placeholder="https://vecmenu.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-1.5">
                    <Github className="w-3.5 h-3.5 text-zinc-500" />
                    <span>GitHub URL (optional)</span>
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={formData.githubUrl}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, githubUrl: e.target.value }))
                    }
                    placeholder="https://github.com/ahmadamin30/..."
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <label className="block text-xs font-medium text-zinc-300">Tech Tags</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.tagInput}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, tagInput: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTag();
                      }
                    }}
                    placeholder="Type tag and press Enter..."
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-white cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs text-zinc-300"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Publish & Featured */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/[0.08]">
                <label className="flex items-center gap-3 p-3 rounded-xl bg-[#09090b] border border-white/[0.08] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPublished}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, isPublished: e.target.checked }))
                    }
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <span className="text-xs font-medium text-white block">Published</span>
                    <span className="text-[11px] text-zinc-500 block">
                      Visible on the public portfolio
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-[#09090b] border border-white/[0.08] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }))
                    }
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <span className="text-xs font-medium text-white block">Featured</span>
                    <span className="text-[11px] text-zinc-500 block">
                      Highlight in admin overview
                    </span>
                  </div>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-xs font-medium text-zinc-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingModal}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs font-semibold disabled:opacity-50 cursor-pointer"
                >
                  {submittingModal ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Check className="w-3.5 h-3.5" />
                  )}
                  <span>{editingProjectId ? 'Update Project' : 'Create Project'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
