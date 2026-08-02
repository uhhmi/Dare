import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider} from 'react-router-dom';
import { lazy, Suspense } from 'react';

import { MessageProvider } from './context/MessageContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { DarkModeProvider } from './context/DarkModeContext.jsx';
import { ManagementProvider } from './context/ManagementContext.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Book = lazy(() => import('./pages/Book.jsx'));
// const Poem = lazy(() => import('./pages/Poem.jsx'));
const Author = lazy(() => import('./pages/Author.jsx'));
const Category = lazy(() => import('./pages/Category.jsx'));
const Categories = lazy(() => import('./pages/Categories.jsx'));
const Collect = lazy(() => import('./pages/Collect.jsx'));
const Records = lazy(() => import('./pages/Records.jsx'));
const Reader = lazy(() => import('./pages/Reader.jsx'));
const Thanks = lazy(() => import('./pages/Thanks.jsx'));
const AuthManagement = lazy(() => import('./pages/AuthManagement.jsx'));

import Page404 from './components/utils/404/Page404.jsx';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';
import AuthRedirect from './components/auth/AuthRedirect.jsx';
import Frame from './components/utils/frame/Frame.jsx';
import Loading from './components/utils/Loading.jsx';

import './utils/i18n/i18n.js';
import './index.css';

const router = createBrowserRouter([
  {
    element: <Frame />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/book/:slug", element: <Book /> },
      // { path: "/poem/:slug", element: <Poem /> },
      { path: "/author/:slug", element: <Author /> },
      { path: "/category/:slug", element: <Category /> },
      { path: "/categories", element: <Categories /> },
      { 
        path: "/collect", 
        element: (
          <ProtectedRoute>
            <Collect />
          </ProtectedRoute> 
        )  
      },
      { 
        path: "/records",
        element: (
          <ProtectedRoute>
            <Records />
          </ProtectedRoute> 
        )
      },
      { path: "/thanks", element: <Thanks /> }
    ]
  },
  // {
  //   path: "/authentication/management",
  //   element: (
  //     <AuthRedirect>
  //       <ManagementProvider>
  //         <Suspense fallback={<Loading />}>
  //           <AuthManagement />
  //         </Suspense>
  //       </ManagementProvider>
  //     </AuthRedirect> 
  //   )
  // },
  {
    path: "/reader/:slug",
    element: <Reader />
  },
  {
    path: "*",
    element: (
      <Page404/>
    )
  }
])

createRoot(document.getElementById('root')).render(
    <AuthProvider>
      <DarkModeProvider>
        <MessageProvider>
          <Suspense fallback={<Loading />}>
            <RouterProvider router={router} />
          </Suspense>
        </MessageProvider>
      </DarkModeProvider>
    </AuthProvider>
);
