import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";

export interface ISearchFilterItem {
  name: string;
  value: string;
}

export interface ISearchFilterSelection {
  list: ISearchFilterItem[];
  default: string;
  className?: string;
}

export default function SearchFilterSelection(props: ISearchFilterSelection) {
  return (
    <Select defaultValue={props.default}>
      <SelectTrigger
        className={`border-[#00000080] dark:border-[#FFFFFF80] rounded-[6px] flex-row justify-between ${props.className}`}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {props.list.map((item: ISearchFilterItem, index) => (
            <SelectItem key={index} value={item.value}>
              {item.value}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
