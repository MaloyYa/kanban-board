import { useParams } from "react-router";

export const InfoIndividProject = () => {
  const params = useParams<{ projectId: string }>();

  return <div>InfoIndividProject {params.projectId}</div>;
};
