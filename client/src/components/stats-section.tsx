import { useLanguage } from "./language-provider";

const stats = [
  { key: "courses", value: "500+", color: "text-primary-600 dark:text-primary-400" },
  { key: "students", value: "50,000+", color: "text-purple-600 dark:text-purple-400" },
  { key: "universities", value: "30+", color: "text-cyan-600 dark:text-cyan-400" },
  { key: "fields", value: "6", color: "text-emerald-600 dark:text-emerald-400" },
];

export function StatsSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div
              key={stat.key}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">
                {t(`stats.${stat.key}`)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
