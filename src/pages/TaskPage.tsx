import { useParams } from 'react-router';

export const TaskPage = () => {
    const param = useParams();
    return <div>TaskPage{param.id}</div>;
};
