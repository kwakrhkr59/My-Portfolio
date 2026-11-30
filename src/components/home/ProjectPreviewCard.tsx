"use client";

import Link from "next/link";
import { Project } from "@/types/project";
import { Code } from "lucide-react";
import { localize } from "@/lib/i18n/localize";
import { useLang } from "@/components/layout/LanguageProvider";

interface ProjectPreviewCardProps {
  project: Project;
}

const ProjectPreviewCard: React.FC<ProjectPreviewCardProps> = ({
  project: rawProject,
}) => {
  const { t, lang } = useLang();
  const project = localize(rawProject, lang);
  return (
    <Link href={`/projects/${project.slug}`}>
      <div className="flex flex-col md:flex-row items-start p-6 rounded-xl shadow-lg border border-line bg-background transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="flex-shrink-0 w-16 h-16 bg-primary-soft rounded-lg flex items-center justify-center mr-6 mb-4 md:mb-0">
          <Code className="text-secondary-600 text-xl mr-2" />
        </div>
        <div className="flex-grow">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-1">
            <h3 className="text-xl font-semibold text-foreground">
              {project.title}
            </h3>
          </div>
          <p className="text-foreground-secondary mb-3 text-base">
            {project.homeSummary || project.summary}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {(project.stack || []).slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-primary-soft text-primary-soft-foreground text-xs rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="text-link hover:text-link-hover font-medium">
            {t.projectPreview.viewDetails}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProjectPreviewCard;
