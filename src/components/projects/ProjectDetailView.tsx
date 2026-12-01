"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import {
  Github,
  ExternalLink,
  ArrowLeft,
  Calendar,
  Users,
  Code,
  FlaskConical,
  Lightbulb,
  ListTodo,
  Trophy,
  Wrench,
  FileText,
} from "lucide-react";
import { useLang } from "@/components/layout/LanguageProvider";
import { T } from "@/components/layout/T";
import { localize } from "@/lib/i18n/localize";
import { formatPeriod } from "@/lib/i18n/format";
import { Project } from "@/types/project";
import { pickCardGradient } from "@/lib/colors";

const cardClass =
  "bg-surface rounded-xl shadow-lg border border-line";

function SectionCard({
  title,
  icon,
  children,
}: {
  title: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={`${cardClass} p-6 md:p-8`}>
      <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3 text-foreground">
        {icon}
        {title}
      </h2>
      {children}
    </div>
  );
}

function SideCard({
  title,
  icon,
  children,
}: {
  title: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={`${cardClass} p-6`}>
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-foreground">
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function ProjectDetailView({
  project: rawProject,
}: {
  project: Project;
}) {
  const { lang, t } = useLang();
  const project = localize(rawProject, lang);

  const Icon =
    project.type && project.type.includes("Research") ? FlaskConical : Code;
  const gradient = pickCardGradient(project.id);

  // 대표 이미지는 파일 이름 규칙으로 찾는다: /images/projects/{slug}-desktop.png, {slug}-mobile.png
  // 파일이 없으면 아래 그라디언트 배경과 아이콘이 대신 보인다.
  const [coverFailed, setCoverFailed] = useState(false);
  const coverRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // 하이드레이션 전에 이미 로드에 실패한 경우 onError 를 놓칠 수 있어 한 번 더 확인한다.
    const img = coverRef.current;
    if (img && img.complete && img.naturalWidth === 0) setCoverFailed(true);
  }, []);
  const coverBase = `/images/projects/${project.slug}`;
  // 이미지 위에 제목, 유형, 기간을 얹는다. 이미지 왼쪽 약 40%는 비어 있어서 그 자리에 글자가 놓인다.
  // 이미지는 영역을 가득 채우고(넘치는 부분은 잘림) 그 위에 어두운 그라데이션과 글자를 얹는다.
  // 데스크톱(md 이상)은 영역 비율을 최소 3840:580(=15.104vw)으로 잡고 왼쪽 15% 기준으로 자른다.
  // (aspect-ratio 는 overflow-hidden 과 함께 쓰면 내용이 길어도 늘어나지 않아 min-height 로 대신한다.)
  // 모바일은 영역이 이미지보다 세로로 길어 양옆이 잘리므로, 그림이 있는 오른쪽을 기준으로 자른다.
  // 어느 쪽이든 내용이 더 길면 영역이 그만큼 늘어난다.
  // width/height 는 로딩 전 자리를 잡기 위한 대략적인 값이다.
  const coverCommon = {
    alt: `${project.title} cover`,
    sizes: "100vw",
    quality: 85,
    loading: "eager" as const,
    className:
      "absolute inset-0 w-full h-full object-cover object-[75%_50%] md:object-[15%_50%]",
  };
  const desktopCover = getImageProps({
    ...coverCommon,
    src: `${coverBase}-desktop.png`,
    width: 3840,
    height: 580,
  });
  const mobileCover = getImageProps({
    ...coverCommon,
    // 모바일에서는 세로에 맞춰 확대되므로 화면 폭보다 훨씬 넓게 그려진다.
    sizes: "200vw",
    src: `${coverBase}-mobile.png`,
    width: 1940,
    height: 600,
  });

  useEffect(() => {
    document.title = `${project.title} | ${t.meta.name}`;
  }, [project.title, t.meta.name]);

  const period =
    formatPeriod(project.start, project.end, lang, project.period ?? "") ||
    null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background-subtle to-background-tint">
      <section
        className={`relative w-full overflow-hidden bg-gradient-to-r ${gradient} flex min-h-[18rem] md:min-h-[max(16rem,15.104vw)]`}
      >
        {!coverFailed ? (
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={desktopCover.props.srcSet}
              sizes="100vw"
              width={3840}
              height={580}
            />
            <img
              {...mobileCover.props}
              alt={coverCommon.alt}
              ref={coverRef}
              fetchPriority="high"
              onError={() => setCoverFailed(true)}
            />
          </picture>
        ) : (
          <Icon
            aria-hidden
            className="absolute right-8 md:right-24 top-1/2 -translate-y-1/2 w-40 h-40 md:w-64 md:h-64 text-white/20"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

        <div className="relative container mx-auto px-4 py-6 md:py-8 flex flex-col justify-between gap-8 md:gap-0">
          <div className="max-w-6xl mx-auto w-full">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-white text-sm font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <T k="detail.back" />
            </Link>
          </div>

          <div className="max-w-6xl mx-auto w-full text-white pt-8">
            <div className="md:max-w-[50%]">
              <span className="inline-block px-4 py-1 mb-3 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full">
                {project.type || <T k="detail.project" />}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-tight drop-shadow-md">
                {project.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/90">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{period || <T k="detail.unknownPeriod" />}</span>
                </div>
                {project.team && project.team.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{project.team.join(", ")}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <SectionCard
                title={<T k="detail.overview" />}
                icon={<FileText className="w-6 h-6 text-primary-500" />}
              >
                <p className="text-foreground-muted leading-relaxed">
                  {project.details || project.summary || (
                    <T k="detail.noDescription" />
                  )}
                </p>
              </SectionCard>

              {project.goal && (
                <SectionCard
                  title={<T k="detail.goal" />}
                  icon={<Lightbulb className="w-6 h-6 text-warning-500" />}
                >
                  <p className="text-foreground-muted leading-relaxed">
                    {project.goal}
                  </p>
                </SectionCard>
              )}

              {project.features && project.features.length > 0 && (
                <SectionCard
                  title={<T k="detail.keyFeatures" />}
                  icon={<ListTodo className="w-6 h-6 text-accent-500" />}
                >
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-soft flex items-center justify-center mt-0.5">
                          <div className="h-2 w-2 rounded-full bg-link" />
                        </div>
                        <span className="text-foreground-muted">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              )}

              {project.challenges && (
                <SectionCard
                  title={<T k="detail.challenges" />}
                  icon={<Wrench className="w-6 h-6 text-orange-500" />}
                >
                  <p className="text-foreground-muted leading-relaxed">
                    {project.challenges}
                  </p>
                </SectionCard>
              )}

              {project.results && (
                <SectionCard
                  title={<T k="detail.results" />}
                  icon={<Trophy className="w-6 h-6 text-success-500" />}
                >
                  <p className="text-foreground-muted leading-relaxed">
                    {project.results}
                  </p>
                </SectionCard>
              )}
            </div>

            <div className="space-y-8">
              {project.stack && project.stack.length > 0 && (
                <SideCard
                  title={<T k="detail.technologies" />}
                  icon={<Wrench className="w-5 h-5 text-primary-500" />}
                >
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-muted dark:bg-muted-strong text-foreground-secondary text-sm font-medium rounded-md border border-line-strong"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SideCard>
              )}

              {project.team && project.team.length > 0 && (
                <SideCard
                  title={<T k="detail.team" />}
                  icon={<Users className="w-5 h-5 text-accent-500" />}
                >
                  <ul className="space-y-3">
                    {project.team.map((member: string, idx: number) => (
                      <li key={idx} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center text-white text-sm font-semibold">
                          {member.charAt(0)}
                        </div>
                        <span className="text-foreground-muted">
                          {member}
                        </span>
                      </li>
                    ))}
                  </ul>
                </SideCard>
              )}

              {(project.link || project.github) && (
                <SideCard title={<T k="detail.links" />}>
                  <div className="space-y-3">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold text-sm transition-colors shadow-md"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <T k="detail.visit" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-2 bg-inverse hover:bg-inverse-hover text-inverse-foreground rounded-lg font-semibold text-sm transition-colors shadow-md"
                      >
                        <Github className="w-4 h-4" />
                        <T k="detail.github" />
                      </a>
                    )}
                  </div>
                </SideCard>
              )}

              <div className={`${cardClass} p-6 text-center`}>
                <h3 className="text-lg font-bold mb-2 text-foreground">
                  <T k="detail.questions" />
                </h3>
                <p className="text-foreground-muted text-sm mb-4">
                  <T k="detail.questionsDesc" />
                </p>
                <Link
                  href="/contact"
                  className="inline-block w-full py-2 px-4 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-semibold rounded-lg transition-all shadow-md"
                >
                  <T k="detail.contactMe" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
