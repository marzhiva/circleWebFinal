import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Users, Tag, Calendar } from 'lucide-react';
import { storage } from '@/lib/storage';
import type { ClassWithTeacher } from '@/types/database';

export default function ActivityDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [cls, setCls] = useState<ClassWithTeacher | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    const data = storage.getClassById(id);
    if (!data) {
      setNotFound(true);
    } else {
      setCls(data);
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-surface-container rounded-full w-40" />
          <div className="h-12 bg-surface-container rounded-lg w-2/3" />
          <div className="h-48 bg-surface-container rounded-lg" />
        </div>
      </div>
    );
  }

  if (notFound || !cls) {
    return (
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-xl text-center">
        <h2 className="text-headline-lg font-bold mb-4">Activity not found</h2>
        <Link to="/" className="text-primary hover:underline text-body-lg font-semibold">
          Back to Browse
        </Link>
      </div>
    );
  }

  const badges = [
    { icon: Tag, label: cls.category || 'General', color: 'bg-primary/10 text-primary' },
    { icon: Users, label: `Ages ${cls.age_min}–${cls.age_max}`, color: 'bg-secondary-container/40 text-on-secondary-container' },
    { icon: Users, label: `Up to ${cls.capacity} students`, color: 'bg-surface-container-high text-on-surface-variant' },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-lg">
      {/* Back nav */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-lg font-semibold text-label-md"
      >
        <ArrowLeft size={18} />
        Back to Browse
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter animate-fade-up">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-gutter">
          {/* Header card */}
          <div className="content-card relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-48 h-48 bg-primary-fixed opacity-20 rounded-full blur-3xl pointer-events-none" />
            <div className="flex flex-wrap gap-2 mb-4">
              {badges.map((b) => (
                <span key={b.label} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-label-sm font-bold ${b.color}`}>
                  <b.icon size={13} />
                  {b.label}
                </span>
              ))}
            </div>
            <h1 className="text-headline-lg font-bold mb-3">{cls.title}</h1>
            {cls.teachers && (
              <p className="text-body-md text-on-surface-variant">
                Taught by{' '}
                <Link to={`/teacher/${cls.teacher_id}`} className="text-primary font-bold hover:underline">
                  {cls.teachers.full_name}
                </Link>
              </p>
            )}
          </div>

          {/* Description */}
          <div className="content-card">
            <p className="text-body-md text-on-surface leading-relaxed whitespace-pre-line">
              {cls.description || 'No description provided.'}
            </p>
          </div>

          {/* Schedule & Location */}
          <div className="content-card">
            <h2 className="text-headline-md font-semibold mb-4 text-primary">Schedule & Location</h2>
            <div className="space-y-4">
              {cls.schedule_time && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Calendar size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="meta-label mb-0.5">Schedule</p>
                    <p className="text-body-md font-semibold">{cls.schedule_time}</p>
                  </div>
                </div>
              )}
              {cls.location && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="meta-label mb-0.5">Location</p>
                    <p className="text-body-md font-semibold">{cls.location}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-gutter">
          {/* Pricing card */}
          <div className="content-card sticky top-24">
            <div className="mb-4 pb-4 border-b border-outline-variant/30">
              <span className="text-headline-xl font-bold text-primary">${Number(cls.price).toFixed(0)}</span>
              <span className="text-body-md text-on-surface-variant">/month</span>
            </div>


            {cls.teachers && (
              <div>
                <p className="meta-label mb-2">Instructor</p>
                <Link
                  to={`/teacher/${cls.teacher_id}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-container transition-colors group"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-container rounded-full flex items-center justify-center shrink-0">
                    <span className="text-on-primary font-bold text-label-md">
                      {cls.teachers.full_name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-label-md font-bold group-hover:text-primary transition-colors">
                      {cls.teachers.full_name}
                    </p>
                    <p className="text-label-sm text-primary font-semibold">View profile →</p>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
