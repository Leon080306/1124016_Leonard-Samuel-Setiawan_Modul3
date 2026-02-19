import { lazy } from 'react';
import { useAppSelector } from '../hooks/useAppSelector';
import { Route, Routes } from 'react-router';

const HomePage = lazy(() => import('../pages/HomePage'));
const PostPage = lazy(() => import('../pages/PostsList'));
const PostDetail = lazy(() => import('../pages/PostDetail'));
const LoginPage = lazy(() => import('../pages/LoginPage'));

export const AppRoutes = () => {
    const { isLoading, userInfo } = useAppSelector(state => state.auth)

    if(isLoading || !userInfo) {
        return <Routes>
            <Route path='/login' element={<LoginPage />}/>
        </Routes>
    }

    return <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path='/post' element={<PostPage />}/>
        <Route path='/post/:id' element={<PostDetail />}/>
        <Route path='/login' element={<LoginPage />}/>
    </Routes>
}