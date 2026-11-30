"use client";

import { GraduationCap } from "lucide-react";
import { useLang } from "@/components/layout/LanguageProvider";

const educationData = [
  {
    gpa: "4.23 / 4.3",
    icon: GraduationCap,
  },
];

const Education = () => {
  const { t } = useLang();
  return (
    <section
      id="education"
      className="py-16 md:py-24 bg-background-subtle"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            {t.sections.education.title}
          </h2>
          {t.sections.education.desc && (
            <p className="text-lg text-foreground-muted max-w-4xl mx-auto break-keep">
              {t.sections.education.desc}
            </p>
          )}
        </div>
        <div className="space-y-8 max-w-3xl mx-auto">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="flex flex-col md:flex-row items-start p-6 rounded-xl shadow-lg border border-line bg-background transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex-shrink-0 w-16 h-16 bg-primary-soft rounded-lg flex items-center justify-center mr-6 mb-4 md:mb-0">
                <edu.icon className="w-8 h-8 text-link" />
              </div>
              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-1">
                  <h3 className="text-xl font-semibold text-foreground">
                    {t.education.school}
                  </h3>
                  <span className="text-foreground-muted font-medium text-sm md:text-base mt-1 md:mt-0">
                    {t.education.period}
                  </span>
                </div>

                <p className="text-foreground-muted text-sm leading-relaxed">
                  {t.education.degree}
                </p>
                <p className="text-foreground-muted text-sm leading-relaxed">
                  <strong>{t.education.gpa}:</strong> {edu.gpa}
                </p>
                <p className="text-foreground-muted text-sm leading-relaxed">
                  <strong>{t.education.coursework}:</strong>{" "}
                  {t.education.courses}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
