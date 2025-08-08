import { Tabs } from '@mantine/core';
import { ReactNode } from 'react';

export interface TabItem {
  value: string;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
}

interface UserDetailsTabProps {
  tabs: TabItem[];
  defaultValue?: string;
}

export function TabLayout({ tabs, defaultValue }: UserDetailsTabProps) {
  return (
    <Tabs defaultValue={defaultValue || (tabs[0]?.value ?? '')} className='bg-white p-5  rounded-2xl'>
      <Tabs.List className='mb-5'>
        {tabs.map((tab) => (
          <Tabs.Tab key={tab.value} value={tab.value} leftSection={tab.icon}>
            {tab.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Panel key={tab.value} value={tab.value}>
          {tab.content}
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}