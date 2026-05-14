import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Home from './pages/Home';
import FarmerPanel from './pages/FarmerPanel';
import Cart from './pages/Cart';

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "market",
        element: <Navigate to="/#products" replace />,
      },
      {
        path: "farmer",
        element: <FarmerPanel />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
