import {
  IconArrowsLeftRight,
  IconChevronRight,
  IconLogout,
  IconMessageCircle,
  IconPhoto,
  IconSearch,
  IconSettings,
  IconTrash,
} from "@tabler/icons-react";
import {
  Avatar,
  Group,
  MenuDivider,
  MenuDropdown,
  MenuItem,
  MenuLabel,
  MenuTarget,
  Text,
  UnstyledButton,
  Button,
  Menu,
} from "@mantine/core";
import classes from "@/styles/user.module.css";
import { signOut } from "next-auth/react";
import { notify } from "@/lib/notification";
import { useRouter } from "next/navigation";

// Alternative client action if next-auth/react doesn't work

const MenuDisplay = ({ children }: { children: React.ReactNode }) => {

  const router = useRouter();

  const handleSignOut = async () => {
    try {
      // Sign out without redirect
      await signOut({ redirect: false });
      // Then manually redirect
      router.push("/auth");
    } catch (error) {
      console.error("Sign out error:", error);
      notify("Could not sign you out", "error");
    }
  };

  return (
    <Menu shadow="md" width={200}>
      <MenuTarget>{children}</MenuTarget>

      <MenuDropdown>
        <MenuLabel>Application</MenuLabel>
        <MenuItem leftSection={<IconSettings size={14} />}>Settings</MenuItem>
        <MenuItem
          leftSection={<IconLogout size={14} />}
          onClick={handleSignOut}
        >
          Logout
        </MenuItem>

        {/* <MenuDivider /> */}

        {/* <MenuLabel>Danger zone</MenuLabel>
        <MenuItem leftSection={<IconArrowsLeftRight size={14} />}>
          Transfer my data
        </MenuItem>
        <MenuItem color="red" leftSection={<IconTrash size={14} />}>
          Delete my account
        </MenuItem> */}
      </MenuDropdown>
    </Menu>
  );
};

export function UserButton() {
  return (
    <MenuDisplay>
      <UnstyledButton className={classes.user}>
        <Group>
          <Avatar
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-8.png"
            radius="xl"
          />

          <div style={{ flex: 1 }}>
            <Text size="sm" fw={500}>
              Harriette Spoonlicker
            </Text>

            <Text c="dimmed" size="xs">
              hspoonlicker@outlook.com
            </Text>
          </div>

          <IconChevronRight size={14} stroke={1.5} />
        </Group>
      </UnstyledButton>
    </MenuDisplay>
  );
}
