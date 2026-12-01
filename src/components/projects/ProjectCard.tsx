"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { useLang } from "@/components/layout/LanguageProvider";
import { fill } from "@/lib/i18n/fill";
import {
  FaCode,
  FaFlask,
  FaClock,
  FaUsers,
  FaStar,
  FaCheckCircle,
  FaLightbulb,
  FaChartLine,
} from "react-icons/fa";
import { Project } from "@/types/project";
import { localize } from "@/lib/i18n/localize";
import { formatPeriod } from "@/lib/i18n/format";
import { pickCardGradient } from "@/lib/colors";

interface ProjectCardProps {
  project: Project;
}

export const ProjectsPageCard: React.FC<ProjectCardProps> = ({
  project: rawProject,
}) => {
  const { t, lang } = useLang();
  const project = localize(rawProject, lang);
  const period = formatPeriod(
    project.start,
    project.end,
    lang,
    project.period ?? "",
  );
  const Icon = project.title.toLowerCase().includes("research")
    ? FaFlask
    : FaCode;

  const selectedGradient = pickCardGradient(project.id);

  // 미리보기 이미지는 상세 페이지용 모바일 이미지(/images/projects/{slug}-mobile.png)를 그대로 쓴다.
  // 파일이 없으면 아래 그라디언트 헤더가 대신 보인다.
  const [coverFailed, setCoverFailed] = useState(false);
  const coverRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // 하이드레이션 전에 이미 로드에 실패한 경우 onError 를 놓칠 수 있어 한 번 더 확인한다.
    const img = coverRef.current;
    if (img && img.complete && img.naturalWidth === 0) setCoverFailed(true);
  }, []);
  const cover = getImageProps({
    src: `/images/projects/${project.slug}-mobile.png`,
    alt: `${project.title} preview`,
    width: 1940,
    height: 600,
    sizes: "(min-width: 1024px) 33vw, (min-width: 720px) 50vw, 100vw",
    quality: 80,
    className: "block w-full h-auto",
  });

  return (
    <Link href={`/projects/${project.slug}`} className="block group">
      <div className="relative bg-background rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-line-subtle cursor-pointer">
        <div
          className={`relative bg-gradient-to-r ${selectedGradient} ${
            coverFailed ? "h-32" : ""
          }`}
        >
          {!coverFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              {...cover.props}
              alt={cover.props.alt}
              ref={coverRef}
              onError={() => setCoverFailed(true)}
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute top-4 left-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Icon className="text-white text-xl" />
                </div>
              </div>
            </>
          )}

          <div className="absolute bottom-3 left-3">
            <span
              className={`px-3 py-1 backdrop-blur-sm rounded-full text-white text-xs font-medium ${
                coverFailed ? "bg-white/20" : "bg-black/40"
              }`}
            >
              {project.type || t.projectCard.project}
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-accent-500 group-hover:bg-clip-text transition-all duration-300 line-clamp-2">
            {project.title}
          </h3>

          <p className="text-foreground-muted text-sm mb-4 line-clamp-3 leading-relaxed">
            {project.summary}
          </p>

          {project.goal && (
            <div className="mb-4 p-3 bg-primary-soft rounded-lg border-l-4 border-primary-500">
              <div className="flex items-start">
                <FaLightbulb className="text-primary-500 mt-1 mr-2 text-sm flex-shrink-0" />
                <p className="text-primary-soft-foreground text-xs line-clamp-2 font-medium">
                  {project.goal}
                </p>
              </div>
            </div>
          )}

          {project.features && project.features.length > 0 && (
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-foreground-secondary mb-2 flex items-center">
                <FaCheckCircle className="mr-1 text-success-500" />
                {t.projectCard.keyFeatures}
              </h4>
              <div className="space-y-1">
                {project.features.slice(0, 3).map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center text-xs text-foreground-muted"
                  >
                    <div className="w-1.5 h-1.5 bg-success-400 rounded-full mr-2 flex-shrink-0"></div>
                    <span className="line-clamp-1">{feature}</span>
                  </div>
                ))}
                {project.features.length > 3 && (
                  <div className="text-xs text-foreground-subtle pl-3">
                    {fill(
                      t.projectCard.moreFeatures,
                      project.features.length - 3,
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {project.results && (
            <div className="mb-4 p-3 bg-success-soft rounded-lg">
              <div className="flex items-start">
                <FaChartLine className="text-success-500 mt-1 mr-2 text-sm flex-shrink-0" />
                <p className="text-success-soft-foreground text-xs line-clamp-2">
                  {project.results}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-4 text-xs text-foreground-subtle">
            <div className="flex items-center space-x-4">
              {period && (
                <div className="flex items-center">
                  <FaClock className="mr-1" />
                  <span>{period}</span>
                </div>
              )}

              {project.team && project.team.length > 0 && (
                <div className="flex items-center">
                  <FaUsers className="mr-1" />
                  <span>
                    {project.team.length === 1
                      ? t.projectCard.solo
                      : fill(t.projectCard.members, project.team.length)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center">
              <FaStar className="text-warning-400 mr-1" />
              <span className="text-warning-text font-medium">
                {t.projectCard.featured}
              </span>
            </div>
          </div>

          {project.stack && project.stack.length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs font-semibold text-foreground-secondary mb-2">
                {t.projectCard.techStack}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.slice(0, 4).map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-muted text-foreground-secondary text-xs rounded-md font-medium border border-line hover:bg-muted-strong transition-colors"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="px-2 py-1 bg-gradient-to-r from-muted to-muted-strong text-foreground-muted text-xs rounded-md font-medium">
                    +{project.stack.length - 4}
                  </span>
                )}
              </div>
            </div>
          )}

          {project.challenges && (
            <div className="mb-4 p-2 bg-orange-soft rounded-md">
              <p className="text-orange-soft-foreground text-xs line-clamp-1">
                <span className="font-semibold">{t.projectCard.challenge}</span>{" "}
                {project.challenges}
              </p>
            </div>
          )}

          <div className="relative z-10">
            <button className="w-full py-3 bg-gradient-to-r from-inverse to-inverse-hover text-inverse-foreground rounded-xl font-medium text-sm hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 group-hover:from-primary-600 group-hover:to-accent-500 group-hover:text-white">
              {t.projectCard.explore}
            </button>
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/5 group-hover:to-accent-500/5 transition-all duration-300 pointer-events-none rounded-2xl"></div>
      </div>
    </Link>
  );
};
