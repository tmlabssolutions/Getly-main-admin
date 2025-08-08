"use client";
import { useState } from "react";
import {
  IconChevronDown,
  IconChevronUp,
  IconSearch,
  IconSelector,
} from "@tabler/icons-react";
import {
  Center,
  Group,
  keys,
  ScrollArea,
  Table,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import classes from "@/styles/tablesort.module.css";

export interface TableColumn {
  key: string;
  label: string;
}

interface TableSortProps<T extends Record<string, any>> {
  columns: TableColumn[];
  rows: T[];
  onRowClicked: (data: T) => void;
}

function Th({
  children,
  reversed,
  sorted,
  onSort,
}: {
  children: React.ReactNode;
  reversed: boolean;
  sorted: boolean;
  onSort: () => void;
}) {
  const Icon = sorted
    ? reversed
      ? IconChevronUp
      : IconChevronDown
    : IconSelector;
  return (
    <Table.Th className={classes.th}>
      <UnstyledButton onClick={onSort} className={classes.control}>
        <Group justify="space-between">
          <Text fw={500} fz="sm">
            {children}
          </Text>
          <Center className={classes.icon}>
            <Icon size={16} stroke={1.5} />
          </Center>
        </Group>
      </UnstyledButton>
    </Table.Th>
  );
}

function filterData<T extends Record<string, any>>(
  data: T[],
  search: string,
  columns: TableColumn[]
) {
  const query = search.toLowerCase().trim();
  return data.filter((item) =>
    columns.some((col) => String(item[col.key]).toLowerCase().includes(query))
  );
}

function sortData<T extends Record<string, any>>(
  data: T[],
  payload: {
    sortBy: string | null;
    reversed: boolean;
    search: string;
    columns: TableColumn[];
  }
) {
  const { sortBy } = payload;
  if (!sortBy) {
    return filterData(data, payload.search, payload.columns);
  }
  return filterData(
    [...data].sort((a, b) => {
      if (payload.reversed) {
        return String(b[sortBy]).localeCompare(String(a[sortBy]));
      }
      return String(a[sortBy]).localeCompare(String(b[sortBy]));
    }),
    payload.search,
    payload.columns
  );
}

export function TableSort<T extends Record<string, any>>({
  columns,
  rows,
  onRowClicked,
}: TableSortProps<T>) {
  const [search, setSearch] = useState("");
  const [sortedData, setSortedData] = useState(rows);
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [reverseSortDirection, setReverseSortDirection] = useState(false);

  const setSorting = (field: string) => {
    const reversed = field === sortBy ? !reverseSortDirection : false;
    setReverseSortDirection(reversed);
    setSortBy(field);
    setSortedData(sortData(rows, { sortBy: field, reversed, search, columns }));
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.currentTarget;
    setSearch(value);
    setSortedData(
      sortData(rows, {
        sortBy,
        reversed: reverseSortDirection,
        search: value,
        columns,
      })
    );
  };

  const tableRows = sortedData.map((row, idx) => (
    <Table.Tr
      key={idx}
      onClick={() => onRowClicked(row)}
      className="cursor-pointer group"
    >
      {columns.map((col) => {
        const value = row[col.key];
        let colorClass = "";
        if (typeof value === "string") {
          if (["Verified", "Activated"].includes(value)) {
            colorClass = "text-green-600 font-semibold";
          } else if (["Unverified", "Unactivated"].includes(value)) {
            colorClass = "text-red-600 font-semibold";
          }
        }
        return (
          <Table.Td
            key={col.key}
            className={`${colorClass} group-hover:bg-gray-300`}
          >
            {value}
          </Table.Td>
        );
      })}
    </Table.Tr>
  ));

  return (
    <div className="bg-white shadow shadow-gray-400 p-3 rounded-2xl">
      <ScrollArea>
        <TextInput
          placeholder="Search by any field"
          mb="md"
          leftSection={<IconSearch size={16} stroke={1.5} />}
          value={search}
          onChange={handleSearchChange}
        />
        <Table
          horizontalSpacing="md"
          verticalSpacing="xs"
          miw={700}
          layout="fixed"
        >
          <Table.Thead>
            <Table.Tr>
              {columns.map((col) => (
                <Th
                  key={col.key}
                  sorted={sortBy === col.key}
                  reversed={reverseSortDirection}
                  onSort={() => setSorting(col.key)}
                >
                  {col.label}
                </Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {tableRows.length > 0 ? (
              tableRows
            ) : (
              <Table.Tr>
                <Table.Td colSpan={columns.length}>
                  <Text fw={500} ta="center">
                    Nothing found
                  </Text>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </ScrollArea>
    </div>
  );
}
