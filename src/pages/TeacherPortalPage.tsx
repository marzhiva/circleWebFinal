import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2, Plus, MapPin, Clock, Tag, Users, X, Mail, GraduationCap, Briefcase, Award } from 'lucide-react';
import { storage } from '@/lib/storage';
import { useAuth } from '@/context/AuthContext';
import type { ClassItem, Teacher } from '@/types/database';
import PublishClassModal from '@/components/PublishClassModal';
import '@/styles/teacher-portal.css';

export default function TeacherPortalPage() {
  const { user, teacher, loading: authLoading, refreshTeacher } = useAuth();
  const navigate = useNavigate();

  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editClass, setEditClass] = useState<ClassItem | null>(null);

  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const fetchClasses = useCallback(() => {
    if (!user) return;
    setLoadingClasses(true);
    setClasses(storage.getClassesByTeacherId(user.id));
    setLoadingClasses(false);
  }, [user]);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
      return;
    }
    if (user) fetchClasses();
  }, [user, authLoading, navigate, fetchClasses]);

  const handleDelete = async (cls: ClassItem) => {
    if (!confirm(`Delete "${cls.title}"? This cannot be undone.`)) return;
    storage.deleteClass(cls.id);
    setClasses((prev) => prev.filter((c) => c.id !== cls.id));
  };

  const handleEdit = (cls: ClassItem) => {
    setEditClass(cls);
    setModalOpen(true);
  };

  const handlePublishNew = () => {
    setEditClass(null);
    setModalOpen(true);
  };

  const handleSaved = () => {
    setModalOpen(false);
    setEditClass(null);
    fetchClasses();
  };

  if (authLoading) {
    return (
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="animate-pulse space-y-6">
          <div className="h-48 bg-surface-container rounded-lg" />
          <div className="h-64 bg-surface-container rounded-lg" />
        </div>
      </div>
    );
  }

  if (!user || !teacher) {
    return null;
  }

  const initials = teacher.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();


  return (
    <main className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-lg">
      {/* Profile Header */}
      <section className="mb-xl">
        <div className="bg-surface-container-lowest rounded-lg md:p-lg p-md shadow-soft flex flex-col md:flex-row gap-lg items-center md:items-start text-center md:text-left relative overflow-hidden animate-fade-up">
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary-fixed opacity-20 rounded-full blur-3xl pointer-events-none" />
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-container rounded-full flex items-center justify-center shrink-0 shadow-soft relative z-10">
            <span className="text-on-primary font-bold text-headline-lg">{initials}</span>
          </div>
          <div className="flex-1 relative z-10">
            <h1 className="text-headline-lg font-bold mb-2">{teacher.full_name}</h1>
            {teacher.experience.length > 0 && (
              <p className="text-on-surface-variant text-body-md mb-4 max-w-2xl">{teacher.experience[0]}</p>
            )}
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <div className="flex items-center gap-2 text-on-surface-variant">
                <Mail size={14} className="text-primary" />
                <span className="text-label-md font-semibold">{teacher.email}</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex flex-col gap-3 min-w-[200px] relative z-10">
            <button
              onClick={() => setProfileModalOpen(true)}
              className="bg-primary text-on-primary text-label-md font-semibold py-3 px-6 rounded-full w-full hover:shadow-soft transition-all active:scale-95"
            >
              Edit Public Profile
            </button>
          </div>
        </div>
      </section>

      {/* Mobile edit button */}
      <div className="lg:hidden mb-gutter">
        <button
          onClick={() => setProfileModalOpen(true)}
          className="w-full bg-primary text-on-primary text-label-md font-semibold py-3 px-6 rounded-full hover:shadow-soft transition-all active:scale-95"
        >
          Edit Public Profile
        </button>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Sidebar */}
        <aside className="flex flex-col gap-gutter">
          {/* Personal info */}
          <div className="sidebar-card stagger-1">
            <h3 className="text-headline-md font-semibold mb-md text-primary">Personal Info</h3>
            <div className="space-y-4">
              {teacher.gender && (
                <div>
                  <p className="text-outline text-label-sm font-bold uppercase tracking-wider mb-1">Gender</p>
                  <p className="text-on-surface text-body-md capitalize">{teacher.gender}</p>
                </div>
              )}
              {teacher.phone_number && (
                <div>
                  <p className="text-outline text-label-sm font-bold uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-on-surface text-body-md">{teacher.phone_number}</p>
                </div>
              )}
            </div>
          </div>

          {/* Credentials */}
          <div className="sidebar-card stagger-2">
            <h3 className="text-headline-md font-semibold mb-md text-primary">Credentials</h3>
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <GraduationCap size={16} className="text-primary" />
                  <p className="text-outline text-label-sm font-bold uppercase tracking-wider">Education</p>
                </div>
                {teacher.education.length > 0 ? (
                  <ul className="space-y-2">
                    {teacher.education.map((edu, i) => <li key={i} className="text-body-md">{edu}</li>)}
                  </ul>
                ) : <p className="text-on-surface-variant italic text-body-md">No education entries listed yet.</p>}
              </div>
              <hr className="border-outline-variant/30" />
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Award size={16} className="text-primary" />
                  <p className="text-outline text-label-sm font-bold uppercase tracking-wider">Certifications</p>
                </div>
                {teacher.certificates.length > 0 ? (
                  <ul className="space-y-3">
                    {teacher.certificates.map((cert, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span className="text-body-md">{cert}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-on-surface-variant italic text-body-md">No certifications listed yet.</p>}
              </div>
              <hr className="border-outline-variant/30" />
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase size={16} className="text-primary" />
                  <p className="text-outline text-label-sm font-bold uppercase tracking-wider">Experience</p>
                </div>
                {teacher.experience.length > 0 ? (
                  <ul className="space-y-3">
                    {teacher.experience.map((exp, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                        <span className="text-body-md">{exp}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-on-surface-variant italic text-body-md">No experience listed yet.</p>}
              </div>
            </div>
          </div>
        </aside>

        {/* Class Management */}
        <div className="lg:col-span-2 flex flex-col gap-gutter">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fade-up">
            <h2 className="text-headline-lg font-bold">Manage Classes</h2>
            <button
              onClick={handlePublishNew}
              className="bg-primary text-on-primary flex items-center gap-2 px-6 py-3 rounded-full text-label-md font-semibold hover:shadow-soft active:scale-95 transition-all group"
            >
              <Plus size={18} className="transition-transform group-hover:rotate-90" />
              Publish New Class
            </button>
          </div>

          {/* Class cards */}
          {loadingClasses ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              {[...Array(2)].map((_, i) => <div key={i} className="bg-surface-container rounded-lg h-64 animate-pulse" />)}
            </div>
          ) : classes.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-lg p-xl shadow-soft text-center flex flex-col items-center animate-fade-up">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Plus size={28} className="text-primary opacity-70" />
              </div>
              <h3 className="text-headline-md font-semibold mb-2">No classes yet</h3>
              <p className="text-body-md text-on-surface-variant mb-6 max-w-sm">
                Publish your first class to start reaching parents and students.
              </p>
              <button
                onClick={handlePublishNew}
                className="bg-primary text-on-primary flex items-center gap-2 px-6 py-3 rounded-full text-label-md font-semibold hover:shadow-soft active:scale-95 transition-all"
              >
                <Plus size={18} />
                Publish New Class
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              {classes.map((cls, i) => (
                <div
                  key={cls.id}
                  className="class-card group stagger-0"
                >
                  <div className="p-md flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-2 gap-2">
                      <h4 className="text-headline-md font-semibold group-hover:text-primary transition-colors">{cls.title}</h4>
                    </div>
                    <p className="text-on-surface-variant text-body-md line-clamp-2 mb-4">{cls.description || 'No description.'}</p>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Tag size={13} className="text-primary shrink-0" />
                        <span className="text-label-sm text-on-surface-variant">{cls.category || 'General'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={13} className="text-primary shrink-0" />
                        <span className="text-label-sm text-on-surface-variant">{cls.age_min}-{cls.age_max} yrs</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-label-sm text-on-surface-variant font-bold text-secondary">${Number(cls.price).toFixed(0)}/mo</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={13} className="text-primary shrink-0" />
                        <span className="text-label-sm text-on-surface-variant truncate">{cls.location || 'TBD'}</span>
                      </div>
                    </div>
                    {cls.schedule_time && (
                      <div className="flex items-center gap-2 mb-6">
                        <Clock size={13} className="text-primary shrink-0" />
                        <span className="text-on-surface-variant text-label-md font-semibold">{cls.schedule_time}</span>
                      </div>
                    )}
                    <div className="mt-auto pt-4 border-t border-outline-variant/30 flex justify-between items-center">
                      <button
                        onClick={() => handleEdit(cls)}
                        className="flex items-center gap-1.5 text-primary text-label-md font-semibold hover:bg-primary/10 px-3 py-2 rounded-full transition-colors"
                      >
                        <Pencil size={15} />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cls)}
                        className="p-2 hover:bg-error/10 text-error rounded-full transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {modalOpen && (
        <PublishClassModal
          onClose={() => { setModalOpen(false); setEditClass(null); }}
          onSaved={handleSaved}
          editClass={editClass}
        />
      )}

      {profileModalOpen && teacher && (
        <EditProfileModal
          teacher={teacher}
          onClose={() => setProfileModalOpen(false)}
          onSaved={async () => {
            setProfileModalOpen(false);
            refreshTeacher();
          }}
        />
      )}
    </main>
  );
}

// ---- Edit Profile Modal ----
interface EditProps {
  teacher: Teacher;
  onClose: () => void;
  onSaved: () => void;
}

function EditProfileModal({ teacher, onClose, onSaved }: EditProps) {
  const [fullName, setFullName] = useState(teacher.full_name);
  const [gender, setGender] = useState(teacher.gender);
  const [phone, setPhone] = useState(teacher.phone_number);
  const [education, setEducation] = useState<string[]>(teacher.education.length ? teacher.education : ['']);
  const [experience, setExperience] = useState<string[]>(teacher.experience.length ? teacher.experience : ['']);
  const [certificates, setCertificates] = useState<string[]>(teacher.certificates.length ? teacher.certificates : ['']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addItem = (s: React.Dispatch<React.SetStateAction<string[]>>) => s((p) => [...p, '']);
  const removeItem = (s: React.Dispatch<React.SetStateAction<string[]>>, i: number) => s((p) => p.filter((_, idx) => idx !== i));
  const setItem = (s: React.Dispatch<React.SetStateAction<string[]>>, i: number, v: string) => s((p) => p.map((x, idx) => idx === i ? v : x));

  const save = async () => {
    setLoading(true);
    setError(null);
    try {
      storage.updateTeacher(teacher.id, {
        full_name: fullName.trim(),
        gender: gender.trim(),
        phone_number: phone.trim(),
        education: education.filter(Boolean),
        experience: experience.filter(Boolean),
        certificates: certificates.filter(Boolean),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save.');
      setLoading(false);
      return;
    }
    setLoading(false);
    onSaved();
  };

  const listSection = (
    title: string,
    items: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    placeholder: string
  ) => (
    <div>
      <div className="flex justify-between items-center mb-2">
        <label className="text-label-md font-semibold text-on-surface-variant">{title}</label>
        <button type="button" onClick={() => addItem(setter)} className="flex items-center gap-1 text-primary text-label-sm font-semibold hover:underline">
          <Plus size={14} /> Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={item}
              onChange={(e) => setItem(setter, i, e.target.value)}
              className="form__input flex-1 bg-white px-5 py-2.5"
              placeholder={placeholder}
            />
            {items.length > 1 && (
              <button type="button" onClick={() => removeItem(setter, i)} className="p-2 text-error hover:bg-error/10 rounded-full transition-colors">
                <X size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="modal__overlay">
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel modal__panel--profile no-scrollbar">
        <div className="flex justify-between items-center mb-lg">
          <h2 className="text-headline-lg font-bold">Edit Public Profile</h2>
          <button onClick={onClose} className="modal__close">
            <X size={20} />
          </button>
        </div>

        {error && <div className="error-banner mb-4 p-3">{error}</div>}

        <div className="space-y-5">
          <div>
            <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Full Name</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="form__input w-full bg-white px-5 py-3" />
          </div>
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} className="form__input w-full bg-white px-5 py-3" placeholder="555 123 456" />
            </div>
          </div>

          {listSection('Education', education, setEducation, 'Degree or program')}
          {listSection('Experience', experience, setExperience, 'Role and organization')}
          {listSection('Certifications', certificates, setCertificates, 'Certification name')}

          <button
            onClick={save}
            disabled={loading}
            className="w-full bg-primary text-on-primary text-headline-md font-semibold py-4 rounded-full shadow-soft hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-60"
          >
            {loading ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
