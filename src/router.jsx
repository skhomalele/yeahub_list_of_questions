import { createBrowserRouter, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import QuestionPage from './pages/QuestionPage/QuestionPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import SlugLayout from './components/SlugLayout/SlugLayout';
import DetailedQuestionPage from './pages/DetailedQuestionPage/DetailedQuestionPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/questions/react-frontend-developer" replace /> },
      { path: '*', element: <NotFoundPage /> },
      {
        path: `/questions`,
        children: [
          { index: true, element: <Navigate to="/questions/react-frontend-developer" replace /> },
          {
            path: ':specializationSlug',
            children: [
              {
                index: true,
                element: <QuestionPage />,
              },
              {
                element: <SlugLayout />,
                children: [
                  {
                    path: ':slug',
                    element: <DetailedQuestionPage />,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);
