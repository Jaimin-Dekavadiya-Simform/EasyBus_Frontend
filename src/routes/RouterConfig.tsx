import { UserRoles } from '@/modules/auth/auth.types';
import { ProfilePage } from '@/pages/common/ProfilePage';
import { PassengerDashboard } from '@/pages/passenger/PassengerDashboard';
import { ConductorDashboard } from '@/pages/conductor/ConductorDashboard';
import { OrgAdminDashboard } from '@/pages/org-admin/OrgAdminDashboard';
import { SearchTripsPage } from '@/pages/passenger/SearchTrip';
import { TripsListPage } from '@/pages/passenger/TripsList';
import { SeatSelectionPage } from '@/pages/passenger/SeatSelectionPage';
import { CheckoutPage } from '@/pages/passenger/CheckoutPage';
import { BookingConfirmationPage } from '@/pages/passenger/BookingConfirmationPage';
import { MyBookingsPage } from '@/pages/passenger/MyBookingsPage';

export interface AppRoute {
  path: string;
  element: React.ReactNode;
  allowedRoles: UserRoles[];
}

export const protectedRouteConfig: AppRoute[] = [
  {
    path: '/profile',
    element: <ProfilePage />,
    allowedRoles: Object.values(UserRoles),
  },
  {
    path: '/passenger/dashboard',
    element: <PassengerDashboard />,
    allowedRoles: [UserRoles.PASSENGER],
  },
  {
    path: '/trips/search',
    element: <SearchTripsPage />,
    allowedRoles: Object.values(UserRoles),
  },
  {
    path: '/conductor/dashboard',
    element: <ConductorDashboard />,
    allowedRoles: [UserRoles.CONDUCTOR],
  },
  {
    path: '/org-admin/dashboard',
    element: <OrgAdminDashboard />,
    allowedRoles: [UserRoles.ORG_ADMIN],
  },
  {
    path: '/trips/list',
    element: <TripsListPage />,
    allowedRoles: Object.values(UserRoles),
  },
  {
    path: '/trips/seat-selection',
    element: <SeatSelectionPage />,
    allowedRoles: Object.values(UserRoles),
  },
  {
    path: '/trips/checkout',
    element: <CheckoutPage />,
    allowedRoles: [UserRoles.PASSENGER],
  },
  {
    path: '/bookings',
    element: <MyBookingsPage />,
    allowedRoles: [UserRoles.PASSENGER],
  },
  {
    path: '/bookings/:id',
    element: <BookingConfirmationPage />,
    allowedRoles: [UserRoles.PASSENGER],
  },
];
