import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language-provider";
import { CourseCard } from "./course-card";
import { Course } from "@/types/course";
import { CourseFilters } from "@/types/course";

const fields = ["Mathematics", "Computer Science", "Physics", "Chemistry", "Biology", "Geology"];

export function CourseBrowser() {
  const { t } = useLanguage();
  const [filters, setFilters] = useState<CourseFilters>({
    level: "licence",
  });
  const [searchTerm, setSearchTerm] = useState("");

  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ['/api/courses', filters],
    enabled: true,
  });

  const updateFilter = (key: keyof CourseFilters, value: string | undefined) => {
    setFilters(prev => ({
      ...prev,
      [key]: value === "all" ? undefined : value,
    }));
  };

  const handleSearch = () => {
    setFilters(prev => ({
      ...prev,
      search: searchTerm || undefined,
    }));
  };

  const getSemesterOptions = () => {
    if (filters.level === "licence") {
      return ["S1", "S2", "S3", "S4", "S5", "S6"];
    } else if (filters.level === "master") {
      return ["S1", "S2", "S3", "S4"];
    }
    return [];
  };

  const setActiveLevel = (level: string) => {
    setFilters(prev => ({
      ...prev,
      level,
      semester: undefined, // Reset semester when changing level
    }));
  };

  return (
    <section id="courses" className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('courses.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('courses.subtitle')}
          </p>
        </div>

        {/* Academic Level Tabs */}
        <div className="flex flex-wrap justify-center mb-8 gap-2">
          {[
            { key: "licence", label: t('courses.licence') },
            { key: "master", label: t('courses.masters') },
            { key: "doctorate", label: t('courses.doctorate') },
          ].map(({ key, label }) => (
            <Button
              key={key}
              onClick={() => setActiveLevel(key)}
              variant={filters.level === key ? "default" : "outline"}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                filters.level === key
                  ? "bg-primary-500 text-white shadow-lg"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Input
                type="text"
                placeholder={t('courses.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full px-6 py-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 pl-12"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 transform -translate-y-1/2"
                size="sm"
              >
                Search
              </Button>
            </div>
          </div>

          {/* Field Filter */}
          <div className="lg:w-64">
            <Select onValueChange={(value) => updateFilter("field", value)}>
              <SelectTrigger className="w-full px-6 py-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <SelectValue placeholder={t('courses.allFields')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('courses.allFields')}</SelectItem>
                {fields.map((field) => (
                  <SelectItem key={field} value={field}>
                    {t(`fields.${field}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Semester Filter */}
          <div className="lg:w-48">
            <Select onValueChange={(value) => updateFilter("semester", value)}>
              <SelectTrigger className="w-full px-6 py-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <SelectValue placeholder={
                  getSemesterOptions().length > 0 ? t('courses.allSemesters') : t('courses.allLevels')
                } />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {getSemesterOptions().length > 0 ? t('courses.allSemesters') : t('courses.allLevels')}
                </SelectItem>
                {getSemesterOptions().map((semester) => (
                  <SelectItem key={semester} value={semester}>
                    {semester}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Course Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-200 dark:bg-gray-700 rounded-2xl h-96 animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}

        {courses.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No courses found matching your criteria.
            </p>
          </div>
        )}

        {/* Load More Button */}
        {courses.length > 0 && (
          <div className="text-center mt-12">
            <Button className="px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-xl font-semibold hover:from-primary-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              {t('courses.loadMore')}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
