import { RouterProvider } from 'react-router/dom'
import { router } from './app/router/router'
import Loading from './components/common/Loading'
import Toaster from './components/common/Toaster'

function App() {
  return (
    <>
      <Loading />
      <Toaster/>
      <RouterProvider router={router} />
    </>
  )

}

export default App
