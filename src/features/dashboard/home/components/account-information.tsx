import { Avatar, Group, Text, Paper } from "@mantine/core";
import { IconUser, IconPhone, IconMail, IconHome } from "@tabler/icons-react";
import { KycStepper } from "./kyc-timeline";

export default function AccountInformation() {
  return (
    <Paper
      shadow="xs"
      radius={24}
      p="lg"
      className="flex bg-white flex-col gap-4 w-full"
    >
      <div className="flex flex-row w-full items-start">
        {/* Avatar on the left */}
        <Avatar
          src="https://cdn.jsdelivr.net/gh/realstoman/static@main/3d-avatar/3d-avatar-1.png"
          size={96}
          radius={32}
          className="mr-8 mt-2"
        />
        {/* Info on the right */}
        <div className="flex-1 flex flex-col gap-2">
          <KycStepper />
          <div className="border-t border-gray-200 my-4" />
          <div className="flex flex-row w-full gap-8 items-start">
            <div className="flex flex-col">
              <div className="flex flex-row items-center gap-1">
                <IconUser size={18} />
                <Text size="sm" c="dimmed">
                  Full Name
                </Text>
              </div>
              <Text fw={600}>Ankit Gupta</Text>
            </div>
            <div className="flex flex-col">
              <div className="flex flex-row items-center gap-1">
                <IconPhone size={18} />
                <Text size="sm" c="dimmed">
                  Contact Number
                </Text>
              </div>
              <Text fw={600}>9887296522</Text>
            </div>
            <div className="flex flex-col">
              <div className="flex flex-row items-center gap-1">
                <IconMail size={18} />
                <Text size="sm" c="dimmed">
                  Email Address
                </Text>
              </div>
              <Text fw={600}>ankit@craxinno.com</Text>
            </div>
          </div>
          <div className="border-t border-gray-200 my-4" />
          {/* Address */}
          <div className="flex flex-row items-start gap-2">
            <IconHome size={18} className="mt-1" />
            <div>
              <Text size="sm" c="dimmed">
                House Address
              </Text>
              <Text fw={500}>
                A-123, 10B scheme, Triveni, Jaipur, Rajasthan, India 302020
              </Text>
            </div>
          </div>
        </div>
      </div>
    </Paper>
  );
}
