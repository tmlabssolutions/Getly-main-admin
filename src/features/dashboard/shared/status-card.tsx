'use client';

import { Card, Group, RingProgress, Text, useMantineTheme } from '@mantine/core';
import classes from '@/styles/statuscard.module.css';

export interface StatusCardStat {
  value: number;
  label: string;
}

interface StatusCardProps {
  completed?: number;
  total?: number;
  stats?: StatusCardStat[];
  title?: string;
  percentage?: number;
}

export type { StatusCardProps };

export function StatusCard({
  completed = 1887,
  total = 2334,
  stats = [
    { value: 447, label: 'Remaining' },
    { value: 76, label: 'In progress' },
  ],
  title = 'Project tasks',
  percentage = 0,
}: StatusCardProps) {
  const theme = useMantineTheme();
  const items = stats.map((stat) => (
    <div key={stat.label}>
      <Text className={classes.label}>{stat.value}</Text>
      <Text size="xs" c="dimmed">
        {stat.label}
      </Text>
    </div>
  ));

  return (
    <Card withBorder p="xl" radius="md" className={classes.card}>
      <div className={classes.inner}>
        <div>
          <Text fz="xl" className={classes.label}>
            {title}
          </Text>
          <div>
            <Text className={classes.lead} mt={30}>
              {completed}
            </Text>
            <Text fz="xs" c="dimmed">
              Completed
            </Text>
          </div>
          <Group mt="lg">{items}</Group>
        </div>

        <div className={classes.ring}>
          <RingProgress
            roundCaps
            thickness={6}
            size={150}
            sections={[{ value: (completed / total) * 100, color: theme.primaryColor }]}
            label={
              <div>
                <Text ta="center" fz="lg" className={classes.label}>
                  {((completed / total) * 100).toFixed(0)}%
                </Text>
                <Text ta="center" fz="xs" c="dimmed">
                  Completed
                </Text>
              </div>
            }
          />
        </div>
      </div>
    </Card>
  );
}