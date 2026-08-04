import { useEffect, type RefObject } from 'react';

type THook = {
    onClickOutside: () => void;
    refElement: RefObject<HTMLElement | null>;
};
export const useClickOutside = ({
    refElement,

    onClickOutside,
}: THook): void => {
    useEffect(() => {
        const clickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (refElement.current && !refElement.current.contains(target)) {
                onClickOutside();
            }
        };
        document.addEventListener('mousedown', clickOutside);
        return () => {
            document.removeEventListener('mousedown', clickOutside);
        };
    }, [refElement, onClickOutside]);
};
