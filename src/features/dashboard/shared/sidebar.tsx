import { IconPlus, IconSearch } from '@tabler/icons-react';
import {
  ActionIcon,
  Badge,
  Box,
  Code,
  Group,
  Text,
  TextInput,
  Tooltip,
  UnstyledButton,
} from '@mantine/core';
import { UserButton } from './user-button';
import classes from '@/styles/sidebar.module.css';
import { useSidebarStore } from '@/store/sidebar-link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function SideBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { links, collections, activeLink, setActiveLink } = useSidebarStore();

  // Set active link on mount based on current URL
  // useEffect(() => {
  //   const found = links.find((link) => pathname.startsWith(link.href));
  //   if (found) setActiveLink(found.key);
  // }, [pathname, links, setActiveLink]);

  const mainLinks = links.map((link) => (
    <UnstyledButton
      key={link.key}
      className={[
        classes.mainLink,
        activeLink.key === link.key ? classes.mainLinkActive : '',
      ].join(' ')}
      onClick={() => {
        setActiveLink(link.key);
        router.push(link.href);
      }}
    >
      <div className={classes.mainLinkInner}>
        <link.icon size={20} className={classes.mainLinkIcon} stroke={1.5} />
        <span>{link.label}</span>
      </div>
      {link.notifications && (
        <Badge size="sm" variant="filled" className={classes.mainLinkBadge}>
          {link.notifications}
        </Badge>
      )}
    </UnstyledButton>
  ));

  // Determine active collection by pathname
  const activeCollectionKey = collections.find((collection) => pathname.startsWith(collection.href))?.key;

  const collectionLinks = collections.map((collection) => (
    <a
      href={collection.href}
      key={collection.key}
      className={[
        classes.collectionLink,
        activeCollectionKey === collection.key ? classes.collectionLinkActive : '',
      ].join(' ')}
      onClick={(e) => {
        e.preventDefault();
        router.push(collection.href);
      }}
    >
      <Box component="span" mr={9} fz={16}>
        {collection.emoji}
      </Box>{' '}
      {collection.label}
    </a>
  ));

  return (
    <nav className={classes.navbar}>
      <div className={classes.section}>
        <UserButton />
      </div>

      <TextInput
        placeholder="Search"
        size="xs"
        leftSection={<IconSearch size={12} stroke={1.5} />}
        rightSectionWidth={70}
        rightSection={<Code className={classes.searchCode}>Ctrl + K</Code>}
        styles={{ section: { pointerEvents: 'none' } }}
        mb="sm"
      />

      <div className={classes.section}>
        <div className={classes.mainLinks}>{mainLinks}</div>
      </div>

      <div className={classes.section}>
        <Group className={classes.collectionsHeader} justify="space-between">
          <Text size="xs" fw={500} c="dimmed">
            Collections
          </Text>
          <Tooltip label="Create collection" withArrow position="right">
            <ActionIcon variant="default" size={18}>
              <IconPlus size={12} stroke={1.5} />
            </ActionIcon>
          </Tooltip>
        </Group>
        <div className={classes.collections}>{collectionLinks}</div>
      </div>
    </nav>
  );
}