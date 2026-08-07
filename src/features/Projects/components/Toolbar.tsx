import { useModalStore } from '@/core/stores/useModalStore';
import { Button } from '@/shared/components/Button';
import { DropDown } from '@/shared/components/DropDown';
import { useShallow } from 'zustand/shallow';
import { CreateProject } from './CreateProject';

type TOptions = {
    label: string;
    param: string;
};
type ToolbarProps = {
    activeStatusLabel: string;
    activeSortByLabel: string;
    statusOptions: TOptions[];
    sortByOptions: TOptions[];
    changeStatusFilter: (arg: string) => void;
    changeSortByFilter: (arg: string) => void;
};
export const Toolbar = ({
    activeSortByLabel,
    activeStatusLabel,
    changeSortByFilter,
    changeStatusFilter,
    sortByOptions,
    statusOptions,
}: ToolbarProps) => {
    const { setComponent, setOpen } = useModalStore(
        useShallow((state) => ({
            setOpen: state.setOpen,
            setComponent: state.setComponent,
        })),
    );
    const openProjectModal = () => {
        setComponent(<CreateProject />);
        setOpen(true);
    };

    return (
        <div className="mb-10 flex w-full flex-col gap-4 md:w-4/5">
            <div className="flex min-w-full items-center justify-between border-b-2 border-gray-700 pb-1 dark:border-gray-300">
                <h3 className="m-0">Проекты</h3>
                <Button label="+ Новый проект" onClick={openProjectModal} />
            </div>
            <div className="flex w-full min-w-full justify-end gap-3">
                <DropDown label={activeStatusLabel} onChange={changeStatusFilter} options={statusOptions} />

                <DropDown label={activeSortByLabel} onChange={changeSortByFilter} options={sortByOptions} />
            </div>
        </div>
    );
};
