import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language-provider";
import { Course } from "@/types/course";
import { Link } from "wouter";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { language, t } = useLanguage();

  const title = language === 'fr' && course.titleFr ? course.titleFr : course.title;
  const description = language === 'fr' && course.descriptionFr ? course.descriptionFr : course.description;
  const fieldName = t(`fields.${course.field}`);

  return (
    <div className="course-card bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-200 dark:border-gray-700">
      <div className={`h-48 bg-gradient-to-r ${course.gradient} relative`}>
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-white bg-opacity-90 rounded-full text-sm font-semibold text-gray-800">
            {course.semester || course.level}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-emerald-500 text-white rounded-full text-sm font-medium">
            {t('courses.free')}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-3">{fieldName}</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <BookOpen className="w-4 h-4 mr-1" />
            <span>{course.materialCount} {t('courses.materials')}</span>
          </div>
          <Link href={`/course/${course.id}`}>
            <Button size="sm" className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors">
              {t('courses.viewCourse')}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
