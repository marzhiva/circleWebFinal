import { useState } from 'react';
import { X, BookOpen } from 'lucide-react';
import { storage } from '@/lib/storage';
import { useAuth } from '@/context/AuthContext';
import type { ClassItem } from '@/types/database';

interface Props {
  onClose: () => void;
  onSaved: () => void;
  editClass?: ClassItem | null;
}

const EMPTY = {
  title: '',
  category: '',
  ageRange: '',
  price: '',
  capacity: '',
  location: '',
  description: '',
  scheduleTime: '',
};

export default function PublishClassModal({ onClose, onSaved, editClass }: Props) {
  const { user } = useAuth();
  const [form, setForm] = useState(() =>
    editClass
      ? {
          title: editClass.title,
          category: editClass.category,
          ageRange: `${editClass.age_min}-${editClass.age_max}`,
          price: String(editClass.price),
          capacity: String(editClass.capacity),
          location: editClass.location,
          description: editClass.description,
          scheduleTime: editClass.schedule_time,
        }
      : EMPTY
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const parseAge = (range: string) => {
    const parts = range.split('-').map((p) => parseInt(p.trim(), 10));
    return {
      age_min: parts[0] || 0,
      age_max: parts[1] || parts[0] || 18,
    };
  };

  const handleSubmit = async () => {
    if (!user) return;
    if (!form.title.trim()) { setError('Class title is required.'); return; }
    setLoading(true);
    setError(null);

    const ages = parseAge(form.ageRange);
    const payload = {
      teacher_id: user.id,
      title: form.title.trim(),
      category: form.category.trim(),
      age_min: ages.age_min,
      age_max: ages.age_max,
      price: parseFloat(form.price) || 0,
      capacity: parseInt(form.capacity, 10) || 10,
      location: form.location.trim(),
      description: form.description.trim(),
      schedule_time: form.scheduleTime.trim(),
      status: 'active' as const,
    };

    try {
      if (editClass) {
        storage.updateClass(editClass.id, payload);
      } else {
        storage.createClass(payload);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save class.');
      setLoading(false);
      return;
    }
    setLoading(false);
    onSaved();
  };

  return (
    <div className="modal__overlay">
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel modal__panel--publish no-scrollbar">
        <div className="flex justify-between items-center mb-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <BookOpen size={20} className="text-primary" />
            </div>
            <h2 className="text-headline-lg font-bold">{editClass ? 'Edit Class' : 'Publish a Class'}</h2>
          </div>
          <button
            onClick={onClose}
            className="modal__close"
          >
            <X size={20} />
          </button>
        </div>

        {error && (
          <div className="error-banner mb-4 p-3">
            {error}
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Class Title *</label>
            <input
              value={form.title}
              onChange={set('title')}
              className="form__input w-full bg-white px-6 py-3"
              placeholder="e.g., English Language - Group 1.1"
            />
          </div>

          <div>
            <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Category</label>
            <input
              value={form.category}
              onChange={set('category')}
              className="form__input w-full bg-white px-6 py-3"
              placeholder="e.g., Art, Dance, Languages"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Age Range</label>
              <input
                value={form.ageRange}
                onChange={set('ageRange')}
                className="form__input w-full bg-white px-6 py-3"
                placeholder="e.g., 5-7"
              />
            </div>
            <div>
              <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Price ($/month)</label>
              <input
                type="text"
                value={form.price}
                onChange={set('price')}
                className="form__input w-full bg-white px-6 py-3"
                placeholder="45"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Location</label>
              <input
                value={form.location}
                onChange={set('location')}
                className="form__input w-full bg-white px-6 py-3"
                placeholder="Downtown Studio or Online"
              />
            </div>
            <div>
              <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Capacity</label>
              <input
                type="text"
                value={form.capacity}
                onChange={set('capacity')}
                className="form__input w-full bg-white px-6 py-3"
                placeholder="10"
              />
            </div>
          </div>

          <div>
            <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Schedule</label>
            <input
              value={form.scheduleTime}
              onChange={set('scheduleTime')}
              className="form__input w-full bg-white px-6 py-3"
              placeholder="Mon, Wed, Fri - 15:00 - 17:00"
            />
          </div>

          <div>
            <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Description</label>
            <textarea
              value={form.description}
              onChange={set('description')}
              className="form__textarea w-full bg-white px-6 py-3"
              placeholder="Describe the class in a few sentences"
              rows={4}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-primary text-on-primary text-headline-md font-semibold py-4 rounded-full shadow-soft hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-60"
          >
            {loading ? 'Saving…' : editClass ? 'Save Changes' : 'Publish Class'}
          </button>
        </div>
      </div>
    </div>
  );
}
