import { useProjects } from "@/hooks/useProjects";
import { ProjectItem } from "@/features/Projects/components/ProjectItem";
import { useMemo } from "react";

export const ProjectsPage = () => {
  const { data: projects } = useProjects();

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    return projects.filter((project) => project);
  }, [projects]);
  console.log(projects);
  console.log(filteredProjects);

  return (
    <div className="flex flex-col items-center gap-5 p-4 text-black dark:border-white dark:text-white">
      <div className="flex min-w-3/4 justify-between border-b-2 border-gray-700 dark:border-gray-300">
        <h3 className="">Projects</h3>
        <button
          onClick={() => {
            alert("New Project clicked");
          }}
        >
          + New Projects
        </button>
      </div>
      <div>Здесь типо фильтры и прочая фигня</div>
      <ul className="grid grid-cols-1 justify-center gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects?.map((project) => (
          <ProjectItem {...project} key={project.id} />
        ))}
      </ul>
      <div>Здесь пагинация</div>
    </div>
  );
};
