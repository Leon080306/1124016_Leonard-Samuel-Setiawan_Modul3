import { lazy } from 'react';
import { useAppSelector } from '../hooks/useAppSelector';
import { Route, Routes } from 'react-router';

const HomePage = lazy(() => import('../pages/HomePage'));
const PostPage = lazy(() => import('../pages/PostsList'));
const PostDetail = lazy(() => import('../pages/PostDetail'));
const LoginPage = lazy(() => import('../pages/LoginPage'));
const AddPost = lazy(() => import('../pages/AddPost'));
const EditPost = lazy(() => import('../pages/EditPost'));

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
        <Route path='/post/add' element={<AddPost />}/>
        {/* tanya ko hans pake useparams bener ga atau ada cara lebih baik */}
        <Route path='/post/edit/:id' element={<EditPost />}/>
        <Route path='/login' element={<LoginPage />}/>
    </Routes>
}