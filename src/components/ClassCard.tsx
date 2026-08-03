import type { ClassWithTeacher } from '@/types/database';
import { Link } from 'react-router-dom';
import { MapPin, Clock } from 'lucide-react';

interface Props {
  cls: ClassWithTeacher;
  index?: number;
}

const STAGGER = ['stagger-0', 'stagger-1', 'stagger-2', 'stagger-3', 'stagger-4', 'stagger-5', 'stagger-6', 'stagger-7', 'stagger-8', 'stagger-9', 'stagger-10', 'stagger-11'];

export default function ClassCard({ cls, index = 0 }: Props) {
  const stagger = STAGGER[index] ?? `stagger-${Math.min(index, 11)}`;
  return (
    <div
      className={`class-card group duration-300 ${stagger}`}
    >
      <div className="p-md flex-1 flex flex-col">
        <div className="mb-3">
          <span className="inline-block bg-primary/10 text-primary text-label-sm px-3 py-1 rounded-full font-bold">
            Ages {cls.age_min}-{cls.age_max}
          </span>
        </div>

        <h3 className="text-headline-md font-semibold mb-1 group-hover:text-primary transition-colors line-clamp-2">
          {cls.title}
        </h3>

        {cls.teachers && (
          <Link
            to={`/teacher/${cls.teacher_id}`}
            className="text-label-md text-on-surface-variant hover:text-primary transition-colors mb-3 font-semibold"
            onClick={(e) => e.stopPropagation()}
          >
            by {cls.teachers.full_name}
          </Link>
        )}

        {cls.location && (
          <div className="flex items-center gap-1.5 text-on-surface-variant mb-2">
            <MapPin size={13} className="shrink-0" />
            <span className="text-label-sm truncate">{cls.location}</span>
          </div>
        )}

        {cls.schedule_time && (
          <div className="flex items-center gap-1.5 text-on-surface-variant mb-4">
            <Clock size={13} className="shrink-0" />
            <span className="text-label-sm">{cls.schedule_time}</span>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-outline-variant/30">
          <div>
            <span className="text-headline-md font-bold text-primary">
              ${Number(cls.price).toFixed(0)}
            </span>
            <span className="text-label-sm text-on-surface-variant">/month</span>
          </div>
          <Link
            to={`/activity/${cls.id}`}
            className="bg-primary text-on-primary text-label-md font-semibold px-5 py-2 rounded-full hover:shadow-soft transition-all active:scale-95"
          >
            View more
          </Link>
        </div>
      </div>
    </div>
  );
}
