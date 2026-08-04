import { useParams } from 'react-router';

export const ProjectDetailPage = () => {
    const params = useParams<{ projectId: string }>();

    return <div>InfoIndividProject {params.projectId}</div>;
};
