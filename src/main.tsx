import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import  './assets/index.css'
import App from './app'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './about'
import Layout from './components/layout'

const router = createBrowserRouter([
  { path:"/",
    element: <Layout />,
    children: [
      { path: "" , element: <App />,},
      { path: "about", element: <About/>}
    ]}
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>

  <RouterProvider router={router}/>
  </StrictMode>,
)
