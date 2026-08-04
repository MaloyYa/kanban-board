import type { Comment } from '@/core/api/apiClient';

type TComment = {
    comment: Comment;
    commentator: string;
};
export const CommentItem = ({ comment, commentator }: TComment) => {
    return (
        <div className="flex flex-col items-start gap-2.5 rounded-lg border p-2">
            <h5 className="text-base font-semibold md:text-lg">{commentator}</h5>
            <p className="w-full text-justify text-sm font-normal md:text-base">{comment.text}</p>
            <span className="block self-end text-sm">
                {comment.createdAt && new Date(comment.createdAt).toLocaleDateString()}
            </span>
        </div>
    );
};
