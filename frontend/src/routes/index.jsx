import { lazy } from 'react';

import { Outlet } from 'react-router';

import MainLayout from '../layout';

const Home = lazy(() => import('src/pages/Home'));
const About = lazy(() => import('src/pages/About'));
const NotFound = lazy(() => import('src/pages/NotFound'));
const Tours = lazy(() => import('src/pages/Tours'));
const Contact = lazy(() => import('src/pages/Contact'));

const routes = [
    {
        path: '/',
        element: (
            <MainLayout>
                <Outlet />
            </MainLayout>
        ),
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'tours',
                element: <Tours />,
            },
            {
                path: 'about',
                element: <About />,
            },
            {
                path: 'contact',
                element: <Contact />,
            },
        ],
    },
    {
        path: 'not-found',
        element: <NotFound />,
    },
    {
        path: '*',
        element: <NotFound />,
    },
];

export default routes;
