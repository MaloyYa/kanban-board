import type { Comment } from '@/core/api/apiClient';
import type { User } from '@/shared/types/User.type';
import { CommentItem } from './CommentItem';

type TComments = {
    comments: Comment[];
    users: User[];
};

export const Comments = ({ comments, users }: TComments) => {
    if (!comments || comments.length === 0) {
        return (
            <div className="bg flex h-full w-full items-center justify-center rounded-lg border-2 border-gray-300 dark:border-gray-700">
                <p>Комментариев нет</p>
            </div>
        );
    }
    return (
        <div className="mb-20 flex flex-col gap-2.5">
            <p className="text-xl font-bold">Комментарии</p>
            <ul className="flex flex-col gap-2.5 md:max-h-100 md:overflow-scroll">
                {comments.map((comment) => (
                    <CommentItem
                        key={comment.id}
                        comment={comment}
                        commentator={
                            users.find((user) => Number(user.id) === Number(comment.userId))?.name ??
                            'Неизвестный пользователь'
                        }
                    />
                ))}
            </ul>
        </div>
    );
};
