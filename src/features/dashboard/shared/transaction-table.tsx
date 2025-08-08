import { useState } from 'react';
import {
  Badge,
  ActionIcon,
  Tooltip,
  Table,
  Text,
  TextInput,
  ScrollArea,
  Group,
  Center,
  UnstyledButton,
} from '@mantine/core';
import { IconDots, IconChevronDown, IconChevronUp, IconSearch, IconSelector } from '@tabler/icons-react';

export interface TableColumn {
  key: string;
  label: string;
}

export interface TransactionRow {
  [key: string]: any;
  invoiceId: string;
  recipient: string;
  date: string;
  location: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
}

interface TransactionTableProps {
  columns: TableColumn[];
  rows: TransactionRow[];
  onRowClicked: (row: TransactionRow) => void;
}

function statusBadge(status: string) {
  if (status === 'Completed') return <Badge color="green" variant="light">Completed</Badge>;
  if (status === 'Pending') return <Badge color="gray" variant="light">Pending</Badge>;
  if (status === 'Cancelled') return <Badge color="red" variant="light">Cancelled</Badge>;
  return <Badge>{status}</Badge>;
}

function Th({ children, reversed, sorted, onSort }: { children: React.ReactNode; reversed: boolean; sorted: boolean; onSort: () => void }) {
  const Icon = sorted ? (reversed ? IconChevronUp : IconChevronDown) : IconSelector;
  return (
    <Table.Th>
      <UnstyledButton onClick={onSort} className="flex w-full items-center justify-between">
        <Text fw={500} fz="sm">{children}</Text>
        <Center>
          <Icon size={16} stroke={1.5} />
        </Center>
      </UnstyledButton>
    </Table.Th>
  );
}

function filterData(data: TransactionRow[], search: string, columns: TableColumn[]) {
  const query = search.toLowerCase().trim();
  return data.filter((item) =>
    columns.some((col) => String(item[col.key]).toLowerCase().includes(query))
  );
}

function sortData(
  data: TransactionRow[],
  payload: { sortBy: string | null; reversed: boolean; search: string; columns: TableColumn[] }
) {
  const { sortBy } = payload;
  if (!sortBy) {
    return filterData(data, payload.search, payload.columns);
  }
  return filterData(
    [...data].sort((a, b) => {
      if (payload.reversed) {
        return String(b[sortBy as keyof TransactionRow]).localeCompare(String(a[sortBy as keyof TransactionRow]));
      }
      return String(a[sortBy as keyof TransactionRow]).localeCompare(String(b[sortBy as keyof TransactionRow]));
    }),
    payload.search,
    payload.columns
  );
}

export function TransactionTable({ columns, rows, onRowClicked }: TransactionTableProps) {
  const [search, setSearch] = useState('');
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
    setSortedData(sortData(rows, { sortBy, reversed: reverseSortDirection, search: value, columns }));
  };

  const tableRows = sortedData.map((row, idx) => (
    <Table.Tr key={idx} onClick={() => onRowClicked(row)} className="cursor-pointer group">
      {columns.map((col) => {
        let value = row[col.key as keyof TransactionRow];
        if (col.key === 'status') value = statusBadge(String(value));
        if (col.key === 'action') {
          value = (
            <Tooltip label="More actions">
              <ActionIcon variant="subtle" color="gray">
                <IconDots size={18} />
              </ActionIcon>
            </Tooltip>
          );
        }
        return (
          <Table.Td key={col.key} className="group-hover:bg-gray-300">
            {value}
          </Table.Td>
        );
      })}
    </Table.Tr>
  ));

  // Add action column if not present
  const enhancedColumns = [...columns];
//   if (!enhancedColumns.find((c) => c.key === 'action')) {
//     enhancedColumns.push({ key: 'action', label: 'Action' });
//   }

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
        <Table horizontalSpacing="md" verticalSpacing="xs" miw={700} layout="fixed">
          <Table.Thead>
            <Table.Tr>
              {enhancedColumns.map((col) => (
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
                <Table.Td colSpan={enhancedColumns.length}>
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