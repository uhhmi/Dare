import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider} from 'react-router-dom';

import { MessageProvider } from './context/MessageContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { DarkModeProvider } from './context/DarkModeContext.jsx';
import { ManagementProvider } from './context/ManagementContext.jsx';

import AuthManagement from './pages/AuthManagement.jsx';
import Home from './pages/Home.jsx';
import Book from './pages/Book.jsx';
import Author from './pages/Author.jsx';
import Genre from './pages/Genre.jsx';
import Genres from './pages/Genres.jsx';
import Collect from './pages/Collect.jsx';
import Records from './pages/Records.jsx';
import Reader from './pages/Reader.jsx';
import Thanks from './pages/Thanks.jsx';
import PopUpCloser from './pages/PopUpCloser.jsx';

import Page404 from './components/utils/404/Page404.jsx';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';
import AuthRedirect from './components/auth/AuthRedirect.jsx';
import Frame from './components/utils/Frame/Frame.jsx';

import './utils/i18n/i18n.js';
import './index.css';

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Frame>
        <Home />
      </Frame>     
    )
  },
  {
    path: "/authentication/management",
    element: (
      <AuthRedirect>
        <ManagementProvider>
          <AuthManagement />
        </ManagementProvider>
      </AuthRedirect> 
    )
  },
  {
    path: "/book/:slug",
    element: (
      <Frame>
        <Book />
      </Frame>
    )
  },
  {
    path: "/author/:slug",
    element: (
      <Frame>
        <Author />
      </Frame>
    )
  },
  {
    path: "/genre/:slug",
    element: (
      <Frame>
        <Genre />
      </Frame>
    )
  },
  {
    path: "/genres",
    element: (
      <Frame>
        <Genres />
      </Frame>
    )
  },
  {
    path: "/collect",
    element: (
      <ProtectedRoute>
        <Frame>
          <Collect />
        </Frame>
      </ProtectedRoute>
    )
  },
  {
    path: "/records",
    element: (
      <ProtectedRoute>
        <Frame>
            <Records />
        </Frame>
      </ProtectedRoute>
    )
  },
  {
    path: "/reader/:slug",
    element: <Reader />
  },
  {
    path: "/thanks",
    element: (
      <Frame>
        <Thanks />
      </Frame>
    )
  },
  {
    path: "*",
    element: (
      <Page404/>
    )
  },
  {
    path: "/auth/closer",
    element: (
      <PopUpCloser />
    )
  }
])

createRoot(document.getElementById('root')).render(
    <AuthProvider>
      <DarkModeProvider>
        <MessageProvider>
          <RouterProvider router={router} />
        </MessageProvider>
      </DarkModeProvider>
    </AuthProvider>
);
