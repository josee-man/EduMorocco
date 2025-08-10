import { type University, type Course, type Material, type InsertUniversity, type InsertCourse, type InsertMaterial } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Universities
  getUniversities(): Promise<University[]>;
  getUniversity(id: string): Promise<University | undefined>;
  createUniversity(university: InsertUniversity): Promise<University>;

  // Courses
  getCourses(filters?: {
    level?: string;
    field?: string;
    semester?: string;
    search?: string;
    universityId?: string;
  }): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;

  // Materials
  getMaterialsByCourse(courseId: string): Promise<Material[]>;
  getMaterial(id: string): Promise<Material | undefined>;
  createMaterial(material: InsertMaterial): Promise<Material>;
}

export class MemStorage implements IStorage {
  private universities: Map<string, University>;
  private courses: Map<string, Course>;
  private materials: Map<string, Material>;

  constructor() {
    this.universities = new Map();
    this.courses = new Map();
    this.materials = new Map();
    this.seedData();
  }

  private seedData() {
    // Sample universities
    const unis: University[] = [
      {
        id: "1",
        name: "Mohammed V University",
        nameAr: "جامعة محمد الخامس",
        nameFr: "Université Mohammed V",
        location: "Rabat",
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Hassan II University",
        nameAr: "جامعة الحسن الثاني",
        nameFr: "Université Hassan II",
        location: "Casablanca",
        createdAt: new Date(),
      },
    ];

    unis.forEach(uni => this.universities.set(uni.id, uni));

    // Sample courses
    const coursesData: Course[] = [
      {
        id: "1",
        title: "Linear Algebra I",
        titleFr: "Algèbre Linéaire I",
        description: "Fundamental concepts of linear algebra including vector spaces, matrices, and linear transformations.",
        descriptionFr: "Concepts fondamentaux d'algèbre linéaire incluant les espaces vectoriels, matrices et transformations linéaires.",
        field: "Mathematics",
        level: "licence",
        semester: "S1",
        universityId: "1",
        materialCount: 8,
        gradient: "from-blue-500 to-purple-600",
        createdAt: new Date(),
      },
      {
        id: "2",
        title: "Programming Fundamentals",
        titleFr: "Fondamentaux de Programmation",
        description: "Introduction to programming concepts, algorithms, and problem-solving using modern languages.",
        descriptionFr: "Introduction aux concepts de programmation, algorithmes et résolution de problèmes avec des langages modernes.",
        field: "Computer Science",
        level: "licence",
        semester: "S1",
        universityId: "1",
        materialCount: 12,
        gradient: "from-emerald-500 to-cyan-600",
        createdAt: new Date(),
      },
      {
        id: "3",
        title: "Classical Mechanics",
        titleFr: "Mécanique Classique",
        description: "Fundamental principles of classical mechanics, including kinematics, dynamics, and energy.",
        descriptionFr: "Principes fondamentaux de mécanique classique, incluant la cinématique, dynamique et énergie.",
        field: "Physics",
        level: "licence",
        semester: "S2",
        universityId: "2",
        materialCount: 15,
        gradient: "from-red-500 to-pink-600",
        createdAt: new Date(),
      },
      {
        id: "4",
        title: "General Chemistry",
        titleFr: "Chimie Générale",
        description: "Basic principles of chemistry including atomic structure, bonding, and chemical reactions.",
        descriptionFr: "Principes de base de la chimie incluant la structure atomique, liaisons et réactions chimiques.",
        field: "Chemistry",
        level: "licence",
        semester: "S1",
        universityId: "1",
        materialCount: 10,
        gradient: "from-yellow-500 to-orange-600",
        createdAt: new Date(),
      },
      {
        id: "5",
        title: "Cell Biology",
        titleFr: "Biologie Cellulaire",
        description: "Study of cellular structure, function, and processes in living organisms.",
        descriptionFr: "Étude de la structure, fonction et processus cellulaires dans les organismes vivants.",
        field: "Biology",
        level: "licence",
        semester: "S3",
        universityId: "2",
        materialCount: 14,
        gradient: "from-green-500 to-blue-600",
        createdAt: new Date(),
      },
      {
        id: "6",
        title: "Structural Geology",
        titleFr: "Géologie Structurale",
        description: "Study of rock deformation, geological structures, and tectonic processes.",
        descriptionFr: "Étude de la déformation des roches, structures géologiques et processus tectoniques.",
        field: "Geology",
        level: "licence",
        semester: "S2",
        universityId: "1",
        materialCount: 9,
        gradient: "from-purple-500 to-indigo-600",
        createdAt: new Date(),
      },
    ];

    coursesData.forEach(course => this.courses.set(course.id, course));
  }

  async getUniversities(): Promise<University[]> {
    return Array.from(this.universities.values());
  }

  async getUniversity(id: string): Promise<University | undefined> {
    return this.universities.get(id);
  }

  async createUniversity(insertUniversity: InsertUniversity): Promise<University> {
    const id = randomUUID();
    const university: University = { 
      ...insertUniversity, 
      id, 
      createdAt: new Date(),
      nameAr: insertUniversity.nameAr ?? null,
      nameFr: insertUniversity.nameFr ?? null
    };
    this.universities.set(id, university);
    return university;
  }

  async getCourses(filters?: {
    level?: string;
    field?: string;
    semester?: string;
    search?: string;
    universityId?: string;
  }): Promise<Course[]> {
    let courses = Array.from(this.courses.values());

    if (filters) {
      if (filters.level) {
        courses = courses.filter(course => course.level === filters.level);
      }
      if (filters.field) {
        courses = courses.filter(course => course.field === filters.field);
      }
      if (filters.semester) {
        courses = courses.filter(course => course.semester === filters.semester);
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        courses = courses.filter(course => 
          course.title.toLowerCase().includes(searchLower) ||
          course.description.toLowerCase().includes(searchLower) ||
          course.field.toLowerCase().includes(searchLower)
        );
      }
      if (filters.universityId) {
        courses = courses.filter(course => course.universityId === filters.universityId);
      }
    }

    return courses;
  }

  async getCourse(id: string): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = { 
      ...insertCourse, 
      id, 
      createdAt: new Date(),
      semester: insertCourse.semester ?? null,
      universityId: insertCourse.universityId ?? null,
      titleFr: insertCourse.titleFr ?? null,
      descriptionFr: insertCourse.descriptionFr ?? null,
      materialCount: insertCourse.materialCount ?? 0
    };
    this.courses.set(id, course);
    return course;
  }

  async getMaterialsByCourse(courseId: string): Promise<Material[]> {
    return Array.from(this.materials.values()).filter(material => material.courseId === courseId);
  }

  async getMaterial(id: string): Promise<Material | undefined> {
    return this.materials.get(id);
  }

  async createMaterial(insertMaterial: InsertMaterial): Promise<Material> {
    const id = randomUUID();
    const material: Material = { 
      ...insertMaterial, 
      id, 
      createdAt: new Date(),
      url: insertMaterial.url ?? null,
      titleFr: insertMaterial.titleFr ?? null,
      courseId: insertMaterial.courseId ?? null,
      downloadCount: insertMaterial.downloadCount ?? 0
    };
    this.materials.set(id, material);
    return material;
  }
}

export const storage = new MemStorage();
