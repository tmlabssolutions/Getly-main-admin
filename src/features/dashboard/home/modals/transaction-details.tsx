import { Text, Group, Paper, TextInput, Button } from "@mantine/core";
import { TransactionRow } from "../../shared/transaction-table";

interface TransactionDetailsProps {
  data: TransactionRow;
}

export default function TransactionDetails({ data }: TransactionDetailsProps) {
  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-6 rounded-2xl p-4 text-gray-500">
      <div className="flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-full bg-[var(--primary)] flex items-center justify-center mb-2">
          <span className="text-2xl">💸</span>
        </div>
        <Text size="lg" fw={700} className="text-gray-500">
          Transaction preview
        </Text>
        <Text size="sm" c="[var(--text-subtle)]" className="text-center">
          Please review the details below before proceeding with your
          transaction.
        </Text>
      </div>
      <Group className="gap-4">
        <Text size="2xl" fw={700} className="text-[var(--primary)]">
          ₦ 1024.56
        </Text>
        <span className="text-2xl">&#187;</span>
        <Text size="2xl" fw={700} className="text-green-400">
          ₩ 952.69
        </Text>
      </Group>
      <Paper
        radius="md"
        p="md"
        className="bg-[var(--primary-deep)]/80 border border-[var(--primary-subtle)]"
      >
        <Text fw={600} size="sm" className="mb-2 text-[var(--primary-subtle)]">
          Details
        </Text>
        <div className="flex flex-col gap-1 text-xs">
          <div className="flex justify-between">
            <span className="text-[var(--text-subtle)]">From address</span>
            <span className="text-gray-500">f4f0tbg27rsk447gwo..cgja</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-subtle)]">To address</span>
            <span className="text-gray-500">0xb794f5ea0baea23..268</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-subtle)]">Gas fee</span>
            <span className="text-gray-500">0.00055463 ETH</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-subtle)]">Time estimate</span>
            <span className="text-gray-500">~15min</span>
          </div>
        </div>
      </Paper>
    </div>
  );
}
