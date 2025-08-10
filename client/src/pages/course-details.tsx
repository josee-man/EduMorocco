import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, Download, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/components/language-provider";
import { Course, Material } from "@/types/course";

export default function CourseDetails() {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();

  const { data: course, isLoading: courseLoading } = useQuery<Course>({
    queryKey: ['/api/courses', id],
    enabled: !!id,
  });

  const { data: materials = [], isLoading: materialsLoading } = useQuery<Material[]>({
    queryKey: ['/api/courses', id, 'materials'],
    enabled: !!id,
  });

  if (courseLoading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-8"></div>
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-8"></div>
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded mb-8"></div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Course not found
          </h1>
          <Link href="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const title = language === 'fr' && course.titleFr ? course.titleFr : course.title;
  const description = language === 'fr' && course.descriptionFr ? course.descriptionFr : course.description;
  const fieldName = t(`fields.${course.field}`);

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Course Header */}
      <section className={`py-20 bg-gradient-to-r ${course.gradient} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Button variant="outline" className="mb-6 text-white border-white/20 hover:bg-white/20">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('nav.home')}
            </Button>
          </Link>
          
          <div className="text-white">
            <div className="flex flex-wrap gap-4 mb-4">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                {course.semester || course.level}
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                {fieldName}
              </span>
              <span className="px-3 py-1 bg-emerald-500 rounded-full text-sm font-medium">
                {t('courses.free')}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
            
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl leading-relaxed mb-8">
              {description}
            </p>
            
            <div className="flex items-center gap-6 text-lg">
              <div className="flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                <span>{course.materialCount} {t('courses.materials')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">Course Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    {description}
                  </p>
                  
                  <h3 className="text-xl font-bold mb-4">Learning Objectives</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300 mb-6">
                    <li>Understand fundamental concepts and principles</li>
                    <li>Apply theoretical knowledge to practical problems</li>
                    <li>Develop critical thinking and analytical skills</li>
                    <li>Prepare for advanced studies in the field</li>
                  </ul>
                  
                  <h3 className="text-xl font-bold mb-4">Prerequisites</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Basic knowledge of mathematics and science is recommended. Some familiarity with the field of study would be beneficial but not required.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Course Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Course Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <span className="font-medium text-gray-600 dark:text-gray-300">Level:</span>
                    <span className="ml-2 capitalize">{course.level}</span>
                  </div>
                  {course.semester && (
                    <div>
                      <span className="font-medium text-gray-600 dark:text-gray-300">Semester:</span>
                      <span className="ml-2">{course.semester}</span>
                    </div>
                  )}
                  <div>
                    <span className="font-medium text-gray-600 dark:text-gray-300">Field:</span>
                    <span className="ml-2">{fieldName}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600 dark:text-gray-300">Materials:</span>
                    <span className="ml-2">{course.materialCount}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Materials */}
              <Card>
                <CardHeader>
                  <CardTitle>Course Materials</CardTitle>
                </CardHeader>
                <CardContent>
                  {materialsLoading ? (
                    <div className="space-y-3">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                      ))}
                    </div>
                  ) : materials.length > 0 ? (
                    <div className="space-y-3">
                      {materials.map((material) => {
                        const materialTitle = language === 'fr' && material.titleFr ? material.titleFr : material.title;
                        return (
                          <div key={material.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center">
                              <BookOpen className="w-4 h-4 mr-3 text-gray-500" />
                              <div>
                                <p className="font-medium text-sm">{materialTitle}</p>
                                <p className="text-xs text-gray-500 capitalize">{material.type.replace('_', ' ')}</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              {material.url && (
                                <Button size="sm" variant="outline">
                                  <ExternalLink className="w-3 h-3" />
                                </Button>
                              )}
                              <Button size="sm" variant="outline">
                                <Download className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-4">
                      No materials available yet.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
