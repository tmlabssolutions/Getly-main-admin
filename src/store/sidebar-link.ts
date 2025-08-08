import { create } from 'zustand';
import { IconBulb, IconCheckbox, IconUser } from '@tabler/icons-react';

interface SidebarLink {
  key: string;
  icon: any;
  label: string;
  href: string;
  notifications?: number | null;
}

interface SidebarCollection {
  key: string;
  emoji: string;
  label: string;
  href: string;
}

interface SidebarStore {
  links: SidebarLink[];
  collections: SidebarCollection[];
  activeLink: SidebarLink;
  setActiveLink: (label: string) => void;
}


const AllLinks: SidebarLink[] = 
[
    { key: 'user-management', icon: IconUser, label: 'User Management', href: '/dashboard', notifications: null },
    { key: 'activity', icon: IconBulb, label: 'Activity', href: '/dashboard/activity', notifications: null },
    { key: 'transactions', icon: IconCheckbox, label: 'Transactions', href: '/dashboard/transactions', notifications: null },
    { key: 'finance-management', icon: IconUser, label: 'Finance Management', href: '/dashboard/finance-management', notifications: null },
  ]

export const useSidebarStore = create<SidebarStore>((set) => ({
  links: AllLinks,
  collections: [
    { key: 'profits', emoji: '💰', label: 'Profits', href: '/dashboard/profits' },
    { key: 'reports', emoji: '✨', label: 'Reports', href: '/dashboard/reports' },
  ],
  activeLink: AllLinks[0],
  setActiveLink: (key: string) => set(prev => ({ activeLink: prev.links.find(l => l.key == key) })),
})); 