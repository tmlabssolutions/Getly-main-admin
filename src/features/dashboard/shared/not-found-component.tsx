import { Paper, Group, Button, Text } from '@mantine/core';
import { IconLayoutDashboard } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';

export default function NotFoundComponent() {
  const router = useRouter();
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Paper shadow="md" p="xl" radius="md" className="text-center max-w-md w-full">
        <Group  mb="md">
          <IconLayoutDashboard size={48} color="#0367FC" />
        </Group>
        <Text size="xl" fw={700} mb="sm">
          Dashboard Page Not Found
        </Text>
        <Text c="dimmed" mb="lg">
          The page you are looking for does not exist in the dashboard section.
        </Text>
        <Button color="blue" variant="filled" onClick={() => router.push('/dashboard')}>
          Go to Dashboard Home
        </Button>
      </Paper>
    </div>
  );
}