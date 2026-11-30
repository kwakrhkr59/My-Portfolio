import { fetchNotionProjectsAll } from "@/lib/fetchProject";
import { Github } from "lucide-react";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { T } from "@/components/layout/T";
import ProjectList from "@/components/projects/ProjectList";

export const metadata = { title: "프로젝트" };

// Notion 수정 사항이 재배포 없이 반영되도록 5분마다 갱신한다.
export const revalidate = 300;

export default async function ProjectsPage() {
  const projects = await fetchNotionProjectsAll();

  return (
    <PageShell>
      <PageHeader page="projects" />

      <ProjectList projects={projects} />

      <div className="text-center">
        <div className="bg-surface rounded-xl p-8 shadow-lg border border-line max-w-md mx-auto">
          <div className="w-16 h-16 bg-inverse rounded-full flex items-center justify-center mx-auto mb-4">
            <Github className="w-8 h-8 text-inverse-foreground" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-2">
            <T k="projectsPage.moreTitle" />
          </h3>
          <p className="text-foreground-muted mb-6">
            <T k="projectsPage.moreDesc" />
          </p>
          <a
            href="https://github.com/kwakrhkr59"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-inverse hover:bg-inverse-hover text-inverse-foreground rounded-lg font-medium transition-colors duration-200 transform hover:scale-105"
          >
            <Github className="w-5 h-5" />
            <T k="projectsPage.moreButton" />
          </a>
        </div>
      </div>
    </PageShell>
  );
}
