import type { Teacher, ClassItem, ClassWithTeacher } from '@/types/database';

const TEACHERS_KEY = 'circle_teachers';
const CLASSES_KEY = 'circle_classes';
const SESSION_KEY = 'circle_session';

function uid(): string {
  return crypto.randomUUID();
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function seedIfNeeded(): void {
  if (localStorage.getItem(TEACHERS_KEY)) return;

  const teachers: Teacher[] = [
    {
      id: uid(),
      full_name: 'Sarah Johnson',
      email: 'sarah@circle.demo',
      password: 'demo1234',
      gender: 'Female',
      phone_number: '555-000-111',
      date_of_birth: null,
      experience: [
        'Lead Art Instructor at Sunshine Early Learning Center',
        'Freelance illustrator for children\u2019s books',
      ],
      education: [
        'BFA in Fine Arts, Rhode Island School of Design',
        'MA in Art Education, Columbia University',
      ],
      certificates: [
        'Certified Early Childhood Educator (ECE)',
        'Safety & First Aid for Kids (Red Cross)',
      ],
      created_at: daysAgo(120),
    },
    {
      id: uid(),
      full_name: 'Marcus Chen',
      email: 'marcus@circle.demo',
      password: 'demo1234',
      gender: 'Male',
      phone_number: '555-000-222',
      date_of_birth: null,
      experience: [
        'Software Engineer turned coding mentor',
        'Taught robotics at Future Innovators Camp',
      ],
      education: [
        'BS Computer Science, MIT',
        'Teaching Certificate in STEM Education',
      ],
      certificates: [
        'Google Certified Educator Level 2',
        'Scratch Programming Instructor',
      ],
      created_at: daysAgo(90),
    },
    {
      id: uid(),
      full_name: 'Elena Rodriguez',
      email: 'elena@circle.demo',
      password: 'demo1234',
      gender: 'Female',
      phone_number: '555-000-333',
      date_of_birth: null,
      experience: [
        'Professional dancer and choreographer for 15 years',
        'Founded the Little Stars Dance Academy',
      ],
      education: [
        'BFA in Dance, Juilliard School',
        'Certificate in Dance Pedagogy',
      ],
      certificates: [
        'Registered Dance Educator (RDE)',
        'Youth Fitness Specialist Certification',
      ],
      created_at: daysAgo(60),
    },
  ];

  const [sarah, marcus, elena] = teachers;

  const classes: ClassItem[] = [
    {
      id: uid(), teacher_id: sarah.id,
      title: 'Creative Canvas: Mixed Media Fun',
      description: 'A journey through textures and colors! We\u2019ll use watercolor, charcoal, and recycled materials to create unique works of art. Each session introduces a new technique while encouraging self-expression and creative confidence.',
      category: 'Art', age_min: 6, age_max: 9, price: 35, capacity: 12,
      location: 'Downtown Creative Hub', schedule_time: 'Mon, Wed, Fri - 15:00 - 17:00',
      status: 'active', created_at: daysAgo(50),
    },
    {
      id: uid(), teacher_id: sarah.id,
      title: 'Little Picassos: Toddler Art Exploration',
      description: 'Sensory-rich art class designed for the youngest artists. Finger painting, clay molding, and stamping help develop fine motor skills while having messy, joyful fun.',
      category: 'Art', age_min: 3, age_max: 5, price: 28, capacity: 8,
      location: 'Sunshine Early Learning Center', schedule_time: 'Tue, Thu - 10:00 - 11:00',
      status: 'active', created_at: daysAgo(45),
    },
    {
      id: uid(), teacher_id: sarah.id,
      title: 'Sketching 101 for Pre-Teens',
      description: 'Learn the fundamentals of drawing \u2014 perspective, shading, proportion, and composition. Perfect for kids who love to doodle and want to take their skills to the next level.',
      category: 'Art', age_min: 10, age_max: 14, price: 40, capacity: 15,
      location: 'Downtown Creative Hub', schedule_time: 'Sat - 09:00 - 12:00',
      status: 'active', created_at: daysAgo(40),
    },
    {
      id: uid(), teacher_id: marcus.id,
      title: 'Code Quest: Scratch Adventures',
      description: 'Kids learn programming logic by building their own games and animations in Scratch. No experience needed \u2014 just curiosity! We cover loops, conditionals, and variables through fun, project-based learning.',
      category: 'Coding', age_min: 8, age_max: 12, price: 50, capacity: 10,
      location: 'Future Innovators Lab', schedule_time: 'Mon, Wed - 16:00 - 17:30',
      status: 'active', created_at: daysAgo(35),
    },
    {
      id: uid(), teacher_id: marcus.id,
      title: 'Robotics Build Club',
      description: 'Build and program real robots using LEGO Mindstorms and micro:bit. Teams work together to solve engineering challenges. A great intro to mechanical design and teamwork.',
      category: 'Coding', age_min: 11, age_max: 15, price: 65, capacity: 8,
      location: 'Future Innovators Lab', schedule_time: 'Sat - 13:00 - 16:00',
      status: 'active', created_at: daysAgo(30),
    },
    {
      id: uid(), teacher_id: marcus.id,
      title: 'Python for Young Inventors',
      description: 'A gentle introduction to text-based programming. Students build simple apps, calculators, and text-based games while learning core Python concepts.',
      category: 'Coding', age_min: 12, age_max: 17, price: 55, capacity: 12,
      location: 'Online', schedule_time: 'Tue, Thu - 18:00 - 19:30',
      status: 'active', created_at: daysAgo(25),
    },
    {
      id: uid(), teacher_id: elena.id,
      title: 'Tiny Tappers: Intro to Tap Dance',
      description: 'A playful first dance class focused on rhythm, coordination, and basic tap steps. Kids love making music with their feet! Tap shoes provided for the first session.',
      category: 'Dance', age_min: 4, age_max: 7, price: 30, capacity: 10,
      location: 'Little Stars Dance Academy', schedule_time: 'Sat - 10:00 - 11:00',
      status: 'active', created_at: daysAgo(20),
    },
    {
      id: uid(), teacher_id: elena.id,
      title: 'Hip Hop Kidz',
      description: 'High-energy dance class teaching age-appropriate hip hop choreography, freezes, and freestyle. Builds confidence, musicality, and stage presence. No prior dance experience required.',
      category: 'Dance', age_min: 8, age_max: 13, price: 38, capacity: 16,
      location: 'Little Stars Dance Academy', schedule_time: 'Mon, Wed - 17:00 - 18:00',
      status: 'active', created_at: daysAgo(15),
    },
    {
      id: uid(), teacher_id: elena.id,
      title: 'Ballet Foundations',
      description: 'Classical ballet training emphasizing posture, flexibility, and grace. Students learn positions, barre work, and simple combinations in a supportive environment.',
      category: 'Dance', age_min: 7, age_max: 14, price: 45, capacity: 14,
      location: 'Little Stars Dance Academy', schedule_time: 'Tue, Thu - 16:30 - 18:00',
      status: 'active', created_at: daysAgo(10),
    },
  ];

  write(TEACHERS_KEY, teachers);
  write(CLASSES_KEY, classes);
}

seedIfNeeded();

export const storage = {
  // ---- Classes ----
  getClasses(): ClassWithTeacher[] {
    const teachers = read<Teacher[]>(TEACHERS_KEY, []);
    const classes = read<ClassItem[]>(CLASSES_KEY, [])
      .filter((c) => c.status === 'active')
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
    return classes.map((c) => ({
      ...c,
      teachers: teachers.find((t) => t.id === c.teacher_id)
        ? { id: teachers.find((t) => t.id === c.teacher_id)!.id, full_name: teachers.find((t) => t.id === c.teacher_id)!.full_name, email: teachers.find((t) => t.id === c.teacher_id)!.email }
        : null,
    }));
  },

  getClassById(id: string): ClassWithTeacher | null {
    const teachers = read<Teacher[]>(TEACHERS_KEY, []);
    const cls = read<ClassItem[]>(CLASSES_KEY, []).find((c) => c.id === id);
    if (!cls) return null;
    const teacher = teachers.find((t) => t.id === cls.teacher_id);
    return {
      ...cls,
      teachers: teacher ? { id: teacher.id, full_name: teacher.full_name, email: teacher.email } : null,
    };
  },

  getClassesByTeacherId(teacherId: string): ClassItem[] {
    return read<ClassItem[]>(CLASSES_KEY, [])
      .filter((c) => c.teacher_id === teacherId)
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  },

  createClass(data: Omit<ClassItem, 'id' | 'created_at'>): ClassItem {
    const classes = read<ClassItem[]>(CLASSES_KEY, []);
    const cls: ClassItem = { ...data, id: uid(), created_at: new Date().toISOString() };
    classes.push(cls);
    write(CLASSES_KEY, classes);
    return cls;
  },

  updateClass(id: string, data: Partial<ClassItem>): void {
    const classes = read<ClassItem[]>(CLASSES_KEY, []);
    const idx = classes.findIndex((c) => c.id === id);
    if (idx >= 0) {
      classes[idx] = { ...classes[idx], ...data };
      write(CLASSES_KEY, classes);
    }
  },

  deleteClass(id: string): void {
    const classes = read<ClassItem[]>(CLASSES_KEY, []).filter((c) => c.id !== id);
    write(CLASSES_KEY, classes);
  },

  // ---- Teachers ----
  getTeacherById(id: string): Teacher | null {
    return read<Teacher[]>(TEACHERS_KEY, []).find((t) => t.id === id) ?? null;
  },

  getTeacherByEmail(email: string): Teacher | null {
    return read<Teacher[]>(TEACHERS_KEY, []).find((t) => t.email === email) ?? null;
  },

  createTeacher(data: Omit<Teacher, 'id' | 'created_at'>): Teacher {
    const teachers = read<Teacher[]>(TEACHERS_KEY, []);
    const teacher: Teacher = { ...data, id: uid(), created_at: new Date().toISOString() };
    teachers.push(teacher);
    write(TEACHERS_KEY, teachers);
    return teacher;
  },

  updateTeacher(id: string, data: Partial<Teacher>): void {
    const teachers = read<Teacher[]>(TEACHERS_KEY, []);
    const idx = teachers.findIndex((t) => t.id === id);
    if (idx >= 0) {
      teachers[idx] = { ...teachers[idx], ...data };
      write(TEACHERS_KEY, teachers);
    }
  },

  // ---- Auth ----
  getSession(): string | null {
    return localStorage.getItem(SESSION_KEY);
  },

  setSession(userId: string): void {
    localStorage.setItem(SESSION_KEY, userId);
  },

  clearSession(): void {
    localStorage.removeItem(SESSION_KEY);
  },
};
