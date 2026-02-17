import AppLayout from './components/AppLayout'
import {RouterProvider,createBrowserRouter} from 'react-router-dom'
import Products from './components/Products/Products';

const router = createBrowserRouter([
  {
    path : "/",
    element : <AppLayout/>
  },
  {
    path : "/product/:id",
    element : <Products/>
  }
])
function App() {
  return <RouterProvider router={router} />;
}

export default App;
