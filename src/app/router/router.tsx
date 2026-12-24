import { createBrowserRouter } from 'react-router'
import SignIn from '../../features/auth/pages/SignIn'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SignIn />,
  },
])
