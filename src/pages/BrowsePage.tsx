import { useState, useEffect, useCallback } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { storage } from '@/lib/storage';
import type { ClassWithTeacher } from '@/types/database';
import ClassCard from '@/components/ClassCard';

const CATEGORIES = ['Art', 'Music', 'Sports', 'Coding', 'Dance', 'Languages', 'Science', 'Math'];

const AGE_RANGES = [
  { label: '2-4', min: 2, max: 4 },
  { label: '5-7', min: 5, max: 7 },
  { label: '8-11', min: 8, max: 11 },
  { label: '12-14', min: 12, max: 14 },
  { label: '15-17', min: 15, max: 17 },
  { label: '18+', min: 18, max: 99 },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function toggle<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

export default function BrowsePage() {
  const [classes, setClasses] = useState<ClassWithTeacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedAges, setSelectedAges] = useState<string[]>([]);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(200);
  const [showFilters, setShowFilters] = useState(false);

  const fetchClasses = useCallback(() => {
    setLoading(true);
    const all = storage.getClasses();
    setClasses(all.filter((c) => c.price <= maxPrice));
    setLoading(false);
  }, [maxPrice]);

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  const filtered = classes.filter((c) => {
    if (selectedCategories.length > 0) {
      const catMatch = selectedCategories.some((cat) =>
        c.category.toLowerCase().includes(cat.toLowerCase())
      );
      if (!catMatch) return false;
    }

    if (selectedAges.length > 0) {
      const ageMatch = selectedAges.some((label) => {
        const range = AGE_RANGES.find((r) => r.label === label);
        if (!range) return false;
        return c.age_min <= range.max && c.age_max >= range.min;
      });
      if (!ageMatch) return false;
    }

    if (selectedDays.length > 0) {
      const dayMatch = selectedDays.some((day) =>
        c.schedule_time.toLowerCase().includes(day.toLowerCase())
      );
      if (!dayMatch) return false;
    }

    return true;
  });

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedAges.length > 0 ||
    selectedDays.length > 0;

  const clearAll = () => {
    setSelectedCategories([]);
    setSelectedAges([]);
    setSelectedDays([]);
    setMaxPrice(200);
  };

  const ChipGroup = ({
    label,
    options,
    selected,
    onToggle,
    color = 'primary',
  }: {
    label: string;
    options: string[];
    selected: string[];
    onToggle: (val: string) => void;
    color?: 'primary' | 'secondary';
  }) => (
    <div>
      <p className="text-label-md font-bold text-on-surface-variant mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = selected.includes(opt);
          return (
            <button
              key={opt}
              onClick={() => onToggle(opt)}
              className={`px-3 py-1.5 rounded-full text-label-sm font-bold transition-all ${
                active
                  ? color === 'secondary'
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-primary text-on-primary shadow-soft'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary-container/10 py-xl px-margin-mobile md:px-margin-desktop">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary-fixed opacity-30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-secondary-container opacity-20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto relative">
          <div className="max-w-2xl animate-fade-up">
            <h1 className="text-headline-xl font-bold text-on-background mb-4">
              Discover Amazing Activities for Your Kids
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              Find verified, high-quality classes taught by passionate educators near you.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-lg">
        {/* Filter bar */}
        <div className="flex flex-col gap-4 mb-lg">
          {/* Category quick-chips + Filters toggle */}
          <div className="flex items-start gap-2 flex-wrap">
            {CATEGORIES.map((cat) => {
              const active = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategories((prev) => toggle(prev, cat))}
                  className={`px-4 py-2 rounded-full text-label-md font-semibold transition-all ${
                    active
                      ? 'bg-primary text-on-primary shadow-soft'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-label-md font-semibold transition-all border-2 ml-auto ${
                showFilters || selectedAges.length > 0 || selectedDays.length > 0
                  ? 'border-primary text-primary bg-primary/5'
                  : 'border-outline-variant text-on-surface-variant hover:border-primary/50'
              }`}
            >
              <SlidersHorizontal size={15} />
              Filters
              {(selectedAges.length > 0 || selectedDays.length > 0) && (
                <span className="w-5 h-5 bg-primary text-on-primary rounded-full text-label-sm flex items-center justify-center leading-none">
                  {selectedAges.length + selectedDays.length}
                </span>
              )}
            </button>
          </div>

          {/* Expanded filter panel */}
          {showFilters && (
            <div className="bg-surface-container-lowest rounded-lg p-md shadow-soft border border-outline-variant/30 animate-fade-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ChipGroup
                label="Age Group (yrs)"
                options={AGE_RANGES.map((r) => r.label)}
                selected={selectedAges}
                onToggle={(val) => setSelectedAges((prev) => toggle(prev, val))}
                color="secondary"
              />
              <ChipGroup
                label="Days"
                options={DAYS}
                selected={selectedDays}
                onToggle={(val) => setSelectedDays((prev) => toggle(prev, val))}
                color="secondary"
              />
              <div>
                <p className="text-label-md font-bold text-on-surface-variant mb-3">
                  Max Price: <span className="text-primary">${maxPrice}/mo</span>
                </p>
                <input
                  type="range"
                  min={0}
                  max={500}
                  step={10}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>
            </div>
          )}
        </div>

        {/* Results header */}
        <div className="flex items-center justify-between mb-md">
          <p className="text-label-md text-on-surface-variant font-semibold">
            {loading ? 'Loading...' : `${filtered.length} ${filtered.length === 1 ? 'class' : 'classes'} found`}
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="text-label-md text-primary hover:underline font-semibold flex items-center gap-1"
            >
              <X size={14} /> Clear all
            </button>
          )}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-surface-container rounded-lg h-64 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-xl text-center animate-fade-up">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Search size={32} className="text-primary opacity-60" />
            </div>
            <h3 className="text-headline-md font-semibold mb-2">No classes found</h3>
            <p className="text-body-md text-on-surface-variant max-w-sm">
              Try adjusting your filters to find more activities.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {filtered.map((cls, i) => (
              <ClassCard key={cls.id} cls={cls} index={i} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
