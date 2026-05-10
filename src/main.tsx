import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import App from './App';
import Train from './screens/Train';
import TrainDay from './screens/TrainDay';
import Health from './screens/Health';
import Fuel from './screens/Fuel';
import Groceries from './screens/Groceries';
import Exercises from './screens/Exercises';
import Stats from './screens/Stats';
import ExportImport from './screens/ExportImport';
import Settings from './screens/Settings';
import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/train" replace /> },
      { path: 'train', element: <Train /> },
      { path: 'train/day/:dayId', element: <TrainDay /> },
      { path: 'health', element: <Health /> },
      { path: 'fuel', element: <Fuel /> },
      { path: 'groceries', element: <Groceries /> },
      { path: 'exercises', element: <Exercises /> },
      { path: 'stats', element: <Stats /> },
      { path: 'export', element: <ExportImport /> },
      { path: 'settings', element: <Settings /> }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
