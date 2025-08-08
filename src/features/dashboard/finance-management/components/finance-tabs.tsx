'use client';

import { useState } from 'react';
import { SegmentedControl } from '@mantine/core';
import { IconLayoutDashboard, IconSun, IconTrendingUp } from '@tabler/icons-react';

const tabData = [
  {
    label: (
      <div className="flex items-center gap-1">
        <IconLayoutDashboard size={16} />
        <span>Third Parties</span>
      </div>
    ),
    value: 'overview',
  },
  {
    label: (
      <div className="flex items-center gap-1">
        <IconSun size={16} />
        <span>Order</span>
      </div>
    ),
    value: 'order',
  },
  {
    label: (
      <div className="flex items-center gap-1">
        <IconTrendingUp size={16} />
        <span>Sales</span>
      </div>
    ),
    value: 'sales',
  },
];

export default function FinanceTabs() {
  const [value, setValue] = useState('overview');
  return (
    <SegmentedControl
      value={value}
      color='#0367FC'
      onChange={setValue}
      data={tabData}
      radius="xl"
      bg={'white'}
      size="md"
      fullWidth={false}
    />
  );
}
