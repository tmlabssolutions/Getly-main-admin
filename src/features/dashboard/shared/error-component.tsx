import { Button, Paper, Text, Group, Stack, ThemeIcon } from "@mantine/core";
import { IconMoodCry, IconRefresh } from "@tabler/icons-react";

interface ErrorComponentProps {
  message: string;
  description?: string;
  onRetry?: () => void;
}

export default function ErrorComponent({
  message,
  description,
  onRetry,
}: ErrorComponentProps) {
  return (
    <div className="w-full flex flex-col items-center justify-center h-[90%]">
      <div className="bg-gradient-to-br rounded-[30px] p-10 from-red-50 to-blue-50 border border-red-200 flex flex-col items-center justify-center max-w-lg w-full">
        <ThemeIcon
          size={64}
          radius={32}
          color="red"
          variant="light"
          className="mb-4 animate-bounce"
        >
          <IconMoodCry size={40} />
        </ThemeIcon>
        <Text size="xl" fw={700} className="text-red-600 mb-2 text-center">
          {message}
        </Text>
        {description && (
          <Text size="md" c="dimmed" className="mb-6 text-center">
            {description}
          </Text>
        )}
        {onRetry && (
          <Button
            leftSection={<IconRefresh size={18} />}
            variant="gradient"
            gradient={{ from: "blue", to: "red", deg: 90 }}
            radius="xl"
            size="md"
            onClick={onRetry}
            className="mt-2 shadow-lg hover:scale-105 transition-transform"
          >
            Retry
          </Button>
        )}
      </div>
    </div>
  );
}
