import { BookOpen, Globe, CheckCircle } from "lucide-react";
import { useLanguage } from "./language-provider";

const features = [
  {
    icon: BookOpen,
    key: "freeAccess",
    gradient: "from-primary-500 to-purple-600",
  },
  {
    icon: Globe,
    key: "multiLanguage",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: CheckCircle,
    key: "qualityAssured",
    gradient: "from-emerald-500 to-green-600",
  },
];

export function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('features.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={feature.key} className="text-center group">
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {t(`features.${feature.key}.title`)}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t(`features.${feature.key}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
