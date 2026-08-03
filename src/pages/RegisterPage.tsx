import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Plus, X, GraduationCap, Briefcase, Award, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [education, setEducation] = useState(['']);
  const [experience, setExperience] = useState(['']);
  const [certificates, setCertificates] = useState(['']);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const addItem = (setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter((prev) => [...prev, '']);
  };
  const removeItem = (setter: React.Dispatch<React.SetStateAction<string[]>>, idx: number) => {
    setter((prev) => prev.filter((_, i) => i !== idx));
  };
  const setItem = (setter: React.Dispatch<React.SetStateAction<string[]>>, idx: number, val: string) => {
    setter((prev) => prev.map((v, i) => (i === idx ? val : v)));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setError('Full name, email, and password are required.');
      return;
    }
    setLoading(true);
    setError(null);
    const { error: err } = await signUp({
      email,
      password,
      fullName,
      gender,
      phone,
      dateOfBirth,
      education: education.filter(Boolean),
      experience: experience.filter(Boolean),
      certificates: certificates.filter(Boolean),
    });
    if (err) {
      setError(err);
      setLoading(false);
      return;
    }
    setLoading(false);
    navigate('/portal');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-surface-container-low py-xl px-margin-mobile">
      <div className="max-w-[760px] mx-auto animate-fade-up">
        <div className="text-center mb-xl">
          <h1 className="text-headline-xl font-bold text-primary mb-3">Teacher Registration</h1>
          <p className="text-body-lg text-on-surface-variant">
            Help us get to know you! Complete your profile to start sharing your expertise with the Circle community.
          </p>
        </div>

        <div className="bg-surface-container-lowest rounded-lg shadow-soft p-lg">
          {error && (
            <div className="mb-6 p-4 bg-error-container text-on-error-container rounded-lg text-label-md">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Info */}
            <section>
              <div className="flex items-center gap-3 mb-md pb-4 border-b border-outline-variant/30">
                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                  <User size={18} className="text-primary" />
                </div>
                <h2 className="text-headline-md font-semibold">Personal Information</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Full Name *</label>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="form__input w-full bg-surface-container-low px-5 py-3"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Preferred Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="form__input w-full bg-surface-container-low px-5 py-3 appearance-none"
                  >
                    <option value="">Select</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                  </select>
                </div>
                <div>
                  <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Date of Birth</label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="form__input w-full bg-surface-container-low px-5 py-3"
                  />
                </div>
                <div>
                  <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Email Address *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form__input w-full bg-surface-container-low px-5 py-3"
                    placeholder="teacher@example.com"
                  />
                </div>
                <div>
                  <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="form__input w-full bg-surface-container-low px-5 py-3"
                    placeholder="555 123 456"
                  />
                </div>
                <div>
                  <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">Password *</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="form__input w-full bg-surface-container-low px-5 py-3 pr-12"
                      placeholder="Min. 6 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Education */}
            <section>
              <div className="flex items-center justify-between mb-md pb-4 border-b border-outline-variant/30">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                    <GraduationCap size={18} className="text-primary" />
                  </div>
                  <h2 className="text-headline-md font-semibold">Education</h2>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(setEducation)}
                  className="flex items-center gap-1.5 text-primary text-label-md font-semibold hover:underline"
                >
                  <Plus size={16} />
                  Add Degree
                </button>
              </div>
              <div className="space-y-3">
                {education.map((edu, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      value={edu}
                      onChange={(e) => setItem(setEducation, i, e.target.value)}
                      className="form__input flex-1 bg-surface-container-low px-5 py-3"
                      placeholder="University, school, or program"
                    />
                    {education.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(setEducation, i)}
                        className="p-2 text-error hover:bg-error/10 rounded-full transition-colors"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section>
              <div className="flex items-center justify-between mb-md pb-4 border-b border-outline-variant/30">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                    <Briefcase size={18} className="text-primary" />
                  </div>
                  <h2 className="text-headline-md font-semibold">Experience</h2>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(setExperience)}
                  className="flex items-center gap-1.5 text-primary text-label-md font-semibold hover:underline"
                >
                  <Plus size={16} />
                  Add Experience
                </button>
              </div>
              <div className="space-y-3">
                {experience.map((exp, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      value={exp}
                      onChange={(e) => setItem(setExperience, i, e.target.value)}
                      className="form__input flex-1 bg-surface-container-low px-5 py-3"
                      placeholder="Organization, role, and duration"
                    />
                    {experience.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(setExperience, i)}
                        className="p-2 text-error hover:bg-error/10 rounded-full transition-colors"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section>
              <div className="flex items-center justify-between mb-md pb-4 border-b border-outline-variant/30">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                    <Award size={18} className="text-primary" />
                  </div>
                  <h2 className="text-headline-md font-semibold">Certifications</h2>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(setCertificates)}
                  className="flex items-center gap-1.5 text-primary text-label-md font-semibold hover:underline"
                >
                  <Plus size={16} />
                  Add Certification
                </button>
              </div>
              <div className="space-y-3">
                {certificates.map((cert, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      value={cert}
                      onChange={(e) => setItem(setCertificates, i, e.target.value)}
                      className="form__input flex-1 bg-surface-container-low px-5 py-3"
                      placeholder="First Aid & CPR Certified"
                    />
                    {certificates.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(setCertificates, i)}
                        className="p-2 text-error hover:bg-error/10 rounded-full transition-colors"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-primary text-on-primary font-semibold px-8 py-4 rounded-full shadow-soft hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-60 text-label-md"
              >
                {loading ? 'Creating account…' : 'Save Profile & Continue'}
                {!loading && <span>→</span>}
              </button>
              <Link
                to="/login"
                className="flex items-center justify-center border-2 border-primary text-primary font-semibold px-8 py-4 rounded-full hover:bg-primary/5 transition-all text-label-md"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
