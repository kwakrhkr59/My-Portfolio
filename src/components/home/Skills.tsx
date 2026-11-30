"use client";

import { Code, Webhook, Brain, Wrench } from "lucide-react";
import { useLang } from "@/components/layout/LanguageProvider";

const skillsData = [
  {
    category: "languages",
    skills: ["Python", "C++", "JavaScript", "TypeScript", "Java"],
    icon: Code,
  },
  {
    category: "web",
    skills: [
      "FastAPI",
      "React",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "HTML/CSS",
    ],
    icon: Webhook,
  },
  {
    category: "ai",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy"],
    icon: Brain,
  },
  {
    category: "tools",
    skills: ["Git", "Docker", "AWS", "Azure", "SQL"],
    icon: Wrench,
  },
] as const;

const Skills = () => {
  const { t } = useLang();
  return (
    <section
      id="skills"
      className="py-16 md:py-24 bg-background-subtle"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            {t.sections.skills.title}
          </h2>
          <p className="text-lg text-foreground-muted max-w-4xl mx-auto break-keep">
            {t.sections.skills.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map(({ category, skills, icon: Icon }, idx) => (
            <div
              key={idx}
              className="bg-background p-6 rounded-xl shadow-lg border border-line transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center mb-4">
                <div className="w-16 h-16 bg-primary-soft rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-8 h-8 text-link" />
                </div>
                <h3 className="text-xl font-semibold text-foreground text-center">
                  {t.skillCategories[category]}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-muted text-foreground-secondary text-sm rounded-full font-medium border border-line hover:bg-muted-strong transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
