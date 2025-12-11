import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import React from 'react'
import ReactDOM from 'react-dom/client'
import Post, { loader as PostsLoader } from './routes/Posts'
import RouteLayout from './routes/RouteLayout';
import NewPost, { action as NewPostAction } from './routes/NewPost';
import './index.css';
import PostDetails from './routes/PostDetail';
import { loader as PostDetailsLoader } from './routes/PostDetail';

const router = createBrowserRouter([
  { 
    path: '/',
    element: <RouteLayout />,
    children: [
      { path: '/',
        element: <Post />,
        loader: PostsLoader,
        children: [
          { path: '/create-post', element: <NewPost />, action: NewPostAction },
          {path: '/:postId', element: <PostDetails />, loader: PostDetailsLoader}
        ]
      },
    ]}
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
