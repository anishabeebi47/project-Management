import { createBrowserRouter, Navigate } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <div>Dashboard View</div> },
      { path: 'projects', element: <div>Projects View</div> },
      { path: 'kanban', element: <div>Kanban Board View</div> },
      { path: 'list', element: <div>Task List View</div> },
      { path: 'calendar', element: <div>Calendar View</div> },
      { path: 'timeline', element: <div>Gantt Timeline View</div> },
    ],
  },
]);