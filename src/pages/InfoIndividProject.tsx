import { useParams } from 'react-router';

export const InfoIndividProject = () => {
    const params = useParams<{ projectId: string }>();
    console.log(params);
    return <div>InfoIndividProject {params.projectId}</div>;
};
