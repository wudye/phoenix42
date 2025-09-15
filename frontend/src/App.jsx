import './App.css'
import ErrorBoundary from './components/ErrorBoundary';
import { createBrowserRouter, RouterProvider, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

import Navbar from './components/home/Navbar.jsx';
import MainPage from './components/home/MainPage';
// import DetailPage from '@/pages/home/DetailPage';
// import CartPage from '@/pages/home/CartPage';
// import SettlementPage from '@/pages/home/SettlementPage';
// import PaymentPage from '@/pages/home/PaymentPage';
// import WarehousePage from '@/pages/home/WarehousePage';
// import CommentPage from '@/pages/home/CommentPage';
import LoginPage from './components/login/LoginPage';

import { clearException } from './store/notificationSlice'; // adjust path as needed





const router = createBrowserRouter([
  {
    path: '/',
    element: (<>
    <Navbar />,
        <Outlet />
    </>),
    children: [
      {
        path: '/',
        element: <MainPage />
        
      },
      //     {
      //   path: '/detail/:id',
      //   element: <DetailPage />,
      // },
      // {
      //   path: '/cart',
      //   element: <CartPage />,
      //   meta: { requireAuthentication: true },
      // },
      // {
      //   path: '/settle',
      //   element: <SettlementPage />,
      //   meta: { requireAuthentication: true },
      // },
      // {
      //   path: '/pay',
      //   element: <PaymentPage />,
      //   meta: { requireAuthentication: true },
      // },
      // {
      //   path: '/warehouse',
      //   element: <WarehousePage />,
      //   meta: { requireAuthentication: true, requireAdministrator: true },
      // },
      // {
      //   path: '/comment',
      //   element: <CommentPage />,
      // },

    ]
  },
   {
    path: '/login',
    element: <LoginPage />,
  },

])

const AuthWrapper = ({ children}) => {

  const user = useSelector((state) => state.user || {});
  const isAuthorized = user.isAuthorized || false;
  const isAdministrator = user.isAdministrator || false;
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const route = location.route || {};
    const { meta } = route;
    if (meta?.requireAuthentication && !isAuthorized) {
      navigate('/login', {state: {from: location.pathname}});
    } else if (meta?.requireAdministrator && !isAdministrator) {
      navigate('/', {replace: true});
    }
  }, [location.pathname, isAuthorized, isAdministrator]);
  return children;
}

function App() {
    const exception = useSelector(state => state.notification.exception);
  const dispatch = useDispatch();

    // This function will be called when the user clicks the close button
    const handleClose = () => {
      dispatch(clearException());
    };

  return (
    <>
       {exception && (
        <div className="custom-alert">
          <span className="custom-alert-title">接收到未处理的异常：</span>
          <span className="custom-alert-message">{exception.message}</span>
          <button className="custom-alert-close" onClick={handleClose}>×</button>
        </div>
      )}
    <ErrorBoundary>
      <RouterProvider router={router}>
        <AuthWrapper>
        </AuthWrapper>
      </RouterProvider>

     
    </ErrorBoundary>
    </>
  )
}

export default App
