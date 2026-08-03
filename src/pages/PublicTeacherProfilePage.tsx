import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, GraduationCap, Briefcase, Award, Mail } from 'lucide-react';
import { storage } from '@/lib/storage';
import type { Teacher, ClassItem, ClassWithTeacher } from '@/types/database';
import ClassCard from '@/components/ClassCard';

export default function PublicTeacherProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    const t = storage.getTeacherById(id);
    if (!t) {
      setNotFound(true);
    } else {
      setTeacher(t);
      setClasses(storage.getClassesByTeacherId(id).filter((c) => c.status === 'active'));
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-surface-container rounded-full w-40" />
          <div className="h-48 bg-surface-container rounded-lg" />
        </div>
      </div>
    );
  }

  if (notFound || !teacher) {
    return (
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-xl text-center">
        <h2 className="text-headline-lg font-bold mb-4">Teacher not found</h2>
        <Link to="/" className="text-primary hover:underline font-semibold">Back to Browse</Link>
      </div>
    );
  }

  const initials = teacher.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();

  const classesWithTeacher: ClassWithTeacher[] = classes.map((c) => ({
    ...c,
    teachers: { id: teacher.id, full_name: teacher.full_name, email: teacher.email },
  }));

  return (
    <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-lg">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-lg font-semibold text-label-md"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* Profile header */}
      <section className="bg-surface-container-lowest rounded-lg p-lg shadow-soft mb-gutter relative overflow-hidden animate-fade-up">
        <div className="absolute -top-10 -right-10 w-56 h-56 bg-primary-fixed opacity-20 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row gap-lg items-center md:items-start text-center md:text-left relative">
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-container rounded-full flex items-center justify-center shrink-0 shadow-soft">
            <span className="text-on-primary font-bold text-headline-lg">{initials}</span>
          </div>
          <div className="flex-1">
            <h1 className="text-headline-lg font-bold mb-2">{teacher.full_name}</h1>
            {teacher.experience.length > 0 && (
              <p className="text-body-md text-on-surface-variant mb-4 max-w-2xl">
                {teacher.experience[0]}
              </p>
            )}
            <div className="flex items-center justify-center md:justify-start gap-2 text-on-surface-variant">
              <Mail size={14} className="text-primary" />
              <span className="text-label-md font-semibold">{teacher.email}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Sidebar */}
        <aside className="flex flex-col gap-gutter">
          {/* Personal info */}
          {teacher.gender && (
            <div className="sidebar-card stagger-1">
              <h3 className="text-headline-md font-semibold mb-md text-primary">Personal Info</h3>
              <div className="space-y-4">
                {teacher.gender && (
                  <div>
                    <p className="text-label-sm font-bold text-outline uppercase tracking-wider mb-1">Gender</p>
                    <p className="text-body-md capitalize">{teacher.gender}</p>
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
          )}

          {/* Credentials */}
          <div className="sidebar-card stagger-2">
            <h3 className="text-headline-md font-semibold mb-md text-primary">Credentials</h3>
            <div className="space-y-5">
              {teacher.education.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap size={16} className="text-primary" />
                    <p className="text-label-sm font-bold text-outline uppercase tracking-wider">Education</p>
                  </div>
                  <ul className="space-y-2">
                    {teacher.education.map((edu, i) => (
                      <li key={i} className="text-body-md text-on-surface">{edu}</li>
                    ))}
                  </ul>
                </div>
              )}

              {teacher.education.length > 0 && teacher.certificates.length > 0 && (
                <hr className="border-outline-variant/30" />
              )}

              {teacher.certificates.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={16} className="text-primary" />
                    <p className="text-label-sm font-bold text-outline uppercase tracking-wider">Certifications</p>
                  </div>
                  <ul className="space-y-2">
                    {teacher.certificates.map((cert, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span className="text-body-md">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {teacher.certificates.length > 0 && teacher.experience.length > 0 && (
                <hr className="border-outline-variant/30" />
              )}

              {teacher.experience.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase size={16} className="text-primary" />
                    <p className="text-label-sm font-bold text-outline uppercase tracking-wider">Experience</p>
                  </div>
                  <ul className="space-y-2">
                    {teacher.experience.map((exp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                        <span className="text-body-md">{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {teacher.education.length === 0 && teacher.certificates.length === 0 && teacher.experience.length === 0 && (
                <p className="text-body-md text-on-surface-variant italic">No credentials listed yet.</p>
              )}
            </div>
          </div>
        </aside>

        {/* Classes */}
        <div className="lg:col-span-2 animate-fade-up stagger-1">
          <h2 className="text-headline-lg font-bold mb-md">Published Classes</h2>
          {classesWithTeacher.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-lg p-lg shadow-soft text-center">
              <p className="text-body-md text-on-surface-variant italic">No active classes at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
              {classesWithTeacher.map((cls, i) => (
                <ClassCard key={cls.id} cls={cls} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
