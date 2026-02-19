// import { StrictMode } from 'react'
import { CssBaseline } from '@mui/material';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client'
// import {LearningHooks} from './LearningHooks.tsx'
// import './index.css'
// import { PostList } from './PostsList.tsx'
import { BrowserRouter } from 'react-router'
import { AppRoutes } from './config/AppRoutes';

// const LearningHooksPage = lazy(() => import('./pages/LearningHooks.tsx'));
// const PostPage = lazy(() => import('./pages/PostsList.tsx'));
// const PostDetail = lazy(() => import('./pages/PostDetail.tsx'));
// const LoginPage = lazy(() => import('./pages/LoginPage.tsx'));

import { Provider } from 'react-redux';
import { store } from './redux/store';
import { Layout } from './components/Layout';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CssBaseline />
      <Provider store={store}>
        <BrowserRouter>
          <Layout>
            <AppRoutes />
          </Layout>
        </BrowserRouter>
      </Provider>
  </StrictMode>
)

