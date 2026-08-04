import { cn } from '@/lib/utils';
import { Button } from './Button';

type PaginationProps = {
    setPage: (page: number) => void;
    totalPage: number;

    currentPage: number;
    goPrev: () => void;
    goNext: () => void;
};

export const Pagination = ({ goNext, goPrev, setPage, totalPage, currentPage }: PaginationProps) => {
    if (totalPage) {
        return (
            <div className="flex items-center gap-10">
                {currentPage !== 1 && <Button onClick={goPrev} label="←" border={false} />}
                <ul className="flex gap-5">
                    {new Array(totalPage).fill(0).map((_, index) => (
                        <li
                            key={index}
                            onClick={() => setPage(index + 1)}
                            role="button"
                            className={cn('cursor-pointer', currentPage === index + 1 && 'scale-110 underline')}
                        >
                            {index + 1}
                        </li>
                    ))}
                </ul>

                {currentPage !== totalPage && <Button onClick={goNext} label="→" border={false} />}
            </div>
        );
    }
};
