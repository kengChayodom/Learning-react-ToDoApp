import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import  './assets/index.css'
import App from './app'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './about'
import Layout from './components/layout'
import NotFound from './components/notfound'
import ToDoListDetail from './components/todo-detail'

const router = createBrowserRouter([
  {
    path:"*", element: <NotFound />
  },
  
  { path:"/",
    element: <Layout />,
    children: [
      { path: "" , element: <App />,},
      { path: "about", element: <About/>},
      {path: "todolist/:id" ,element: <ToDoListDetail />}
      
    ]}
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>

  <RouterProvider router={router}/>
  </StrictMode>,
)
