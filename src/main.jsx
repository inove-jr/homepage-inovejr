import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Servicos from './routes/Servicos.jsx'
import QuemSomos from './routes/QuemSomos.jsx'
import Contato from './routes/Contato.jsx'
import Home from './routes/Home.jsx'
import Erro from './routes/ErroPage.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Erro />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "contato", 
        element: <Contato />,
      },
      {
        path: "quemsomos", 
        element: <QuemSomos />
      },
      {
        path: "servicos", 
        element: <Servicos />
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
