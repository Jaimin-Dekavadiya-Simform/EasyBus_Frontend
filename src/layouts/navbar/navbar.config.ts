import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { UserRoles } from '@/modules/auth/auth.types';
import MagnifyingGlassIcon from '@mui/icons-material/Search';
import CalenderIcon from '@mui/icons-material/CalendarToday';
import SettingsIcon from '@mui/icons-material/Settings';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
export interface NavItem {
  title: string;
  path: string;
  icon: React.ComponentType;
  allowedRoles: UserRoles[];
}

export const navigationItems: NavItem[] = [
  {
    title: 'Search Trips',
    path: '/trips/search',
    icon: MagnifyingGlassIcon,
    allowedRoles: [UserRoles.ORG_ADMIN, UserRoles.OPERATOR, UserRoles.PASSENGER],
  },
  {
    title: 'My Bookings',
    path: '/bookings',
    icon: ConfirmationNumberIcon,
    allowedRoles: [UserRoles.PASSENGER],
  },
  {
    title: 'Assigned Trips',
    path: '/assigned-trips',
    icon: CalenderIcon,
    allowedRoles: [UserRoles.CONDUCTOR],
  },
  {
    title: 'Management',
    path: '/admin-dashboard',
    icon: AdminPanelSettingsIcon,
    allowedRoles: [UserRoles.ORG_ADMIN],
  },
  {
    title: 'Settings',
    path: '/settings',
    icon: SettingsIcon,
    allowedRoles: Object.values(UserRoles),
  },
];
