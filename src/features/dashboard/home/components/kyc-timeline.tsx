import { Stepper } from '@mantine/core';
import { IconUser, IconId, IconCheck, IconX } from '@tabler/icons-react';

export function KycStepper({ active = 2 }) {
  return (
    <Stepper active={active} size="xs"className=" h-[30px]">
      <Stepper.Step icon={<IconUser size={16} />} label="Profile" description="Profile created" />
      <Stepper.Step icon={<IconId size={16} />} label="Documents" description="Documents uploaded" />
      <Stepper.Step icon={<IconCheck size={16} />} label="Review" description="Under review" />
      <Stepper.Step icon={<IconCheck size={16} />} label="Approved" description="KYC approved" />
      <Stepper.Step icon={<IconX size={16} />} label="Rejected" description="KYC rejected" />
    </Stepper>
  );
}