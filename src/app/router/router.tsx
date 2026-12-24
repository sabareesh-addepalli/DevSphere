import { createBrowserRouter } from 'react-router'
import SignIn from '../../features/auth/pages/SignIn'
import SignUp from '../../features/auth/pages/SignUp'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SignIn />,
  },
  {
    path: '/signup',
    element: <SignUp />,
  },
])
