import { Button } from "@/shared/components/Button";
import { DropDownSort } from "@/shared/components/DropDownSort";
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
  return (
    <div className="mb-10 flex w-4/5 flex-col gap-4">
      <div className="flex w-full items-center justify-between border-b-2 border-gray-700 pb-1 dark:border-gray-300">
        <h3 className="m-0">Проекты</h3>
        <Button label="+ Новый проект" />
      </div>
      <div className="flex w-full justify-end gap-3">
        <DropDownSort
          label={activeStatusLabel}
          onChange={changeStatusFilter}
          options={statusOptions}
        />

        <DropDownSort
          label={activeSortByLabel}
          onChange={changeSortByFilter}
          options={sortByOptions}
        />
      </div>
    </div>
  );
};
