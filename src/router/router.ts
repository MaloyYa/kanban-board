import { createBrowserRouter } from "react-router";

import { ProjectsPage } from "../pages/ProjectsPage";

import { DashBoard } from "@/features/DashBoard/DashBoard";
import Layout from "@/pages/layout";
import { InfoIndividProject } from "@/pages/InfoIndividProject";
import { TaskPage } from "@/pages/TaskPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: DashBoard,
      },
      {
        path: "projects",
        Component: ProjectsPage,
      },
      {
        path: "projects/:projectId",
        Component: InfoIndividProject,
      },
      {
        path: "tasks/:id",
        Component: TaskPage,
      },
    ],
  },
]);
