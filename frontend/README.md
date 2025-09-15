import { Provider } from 'react-redux'
import { ThemeProvider } from '@mui/material/styles';
import { createBrowserRouter, RouterProvider, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';


# msw for simulate the backend response
# global exception handler  in main.js app.js
# in app.js to do global auth check

# msw for simulate the backend response

    use msw need in public create Then we should add mockServiceWorkers.js file to public folder. To do that need to run

        npx msw init \public\

    this will prompt us a question and need provide yes to that.
    https://chanugatharindu1995.medium.com/mock-service-worker-msw-react-8717129878ef

# global exception handler 
    . 实现思路
    目标：捕获未处理的异常，统一显示或记录。
    React 方案：
    使用 Error Boundary 捕获组件树中的错误。
    通过全局事件监听（如 window.onerror ）捕获其他运行时错误。
    结合状态管理（如 Redux）存储异常信息。
    2. 实现步骤
    (1) 创建 Error Boundary 组件
    在 src/components/ErrorBoundary.jsx 中：

    jsx
    Insert
    Copy
    New File
    Save
    Apply
    import React from 'react';
    import { useDispatch } from 'react-redux';

    const ErrorBoundary = ({ children }) => {
    const dispatch = useDispatch();

    const handleError = (error, errorInfo) => {
        // 将异常信息提交到 Redux store
        dispatch({ type: 'notification/setException', payload: error });
        console.error('Error Boundary Caught:', error, errorInfo);
    };

    return children;
    };

    export default ErrorBoundary;
    (2) 设置全局错误监听
    在 src/main.jsx 中：

    jsx
    Insert
    Copy
    New File
    Save
    Apply
    import React from 'react';
    import ReactDOM from 'react-dom';
    import App from './App';
    import store from './store';

    // 全局错误监听
    window.onerror = (message, source, lineno, colno, error) => {
    store.dispatch({ type: 'notification/setException', payload: error });
    console.error('Global Error:', error);
    };

    ReactDOM.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
    document.getElementById('root')
    );
    (3) 在 Redux 中定义异常处理
    在 src/store/notificationSlice.js 中：

    javascript
    Insert
    Copy
    New File
    Save
    Apply
    import { createSlice } from '@reduxjs/toolkit';

    const notificationSlice = createSlice({
    name: 'notification',
    initialState: {
        exception: null,
    },
    reducers: {
        setException: (state, action) => {
        state.exception = action.payload;
        },
    },
    });

    export const { setException } = notificationSlice.actions;
    export default notificationSlice.reducer;
    (4) 在根组件中包裹 Error Boundary
    在 src/App.jsx 中：

    jsx
    Insert
    Copy
    New File
    Save
    Apply
    import ErrorBoundary from './components/ErrorBoundary';
    import Notification from './components/Notification'; // 假设有一个通知组件

    function App() {
    return (
        <ErrorBoundary>
        <Notification /> {/* 用于显示异常信息 */}
        {/* 其他组件 */}
        </ErrorBoundary>
    );
    }

    export default App;
    3. 功能对比
    Vue 实现	React 等效实现
    Vue.use(errorPlugin)	ErrorBoundary + window.onerror
    store.commit('notification/...')	store.dispatch({ type: '...' })
    全局注入	通过组件和事件监听实现
    4. 注意事项
    Error Boundary 限制：

    仅捕获子组件的渲染错误，不处理事件处理器、异步代码等错误。
    需通过 window.onerror 补充捕获其他错误。
    Redux 集成：

    确保 store 已正确配置并注入到 React 上下文（通过 <Provider> ）。
    生产环境：

    建议在生产环境中将错误上报到日志服务（如 Sentry）。
    5. 测试验证
    触发组件错误：在子组件中抛出异常，验证 ErrorBoundary 是否捕获。
    触发全局错误：在代码中抛出异步错误，验证 window.onerror 是否生效。
    通过以上步骤，你已在 React 项目中实现了与 Vue 类似的全局异常处理机制。

# in app.js to do global auth check
    import { createBrowserRouter, RouterProvider } from 'react-router-dom';
    import { useSelector } from 'react-redux';
    import HomeLayout from '@/pages/home/HomeLayout';
    import MainPage from '@/pages/home/MainPage';
    import DetailPage from '@/pages/home/DetailPage';
    import CartPage from '@/pages/home/CartPage';
    import SettlementPage from '@/pages/home/SettlementPage';
    import PaymentPage from '@/pages/home/PaymentPage';
    import WarehousePage from '@/pages/home/WarehousePage';
    import CommentPage from '@/pages/home/CommentPage';
    import LoginPage from '@/pages/Login';

    const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout />,
        children: [
        {
            path: '/',
            element: <MainPage />,
        },
        {
            path: '/detail/:id',
            element: <DetailPage />,
        },
        {
            path: '/cart',
            element: <CartPage />,
            meta: { requireAuthentication: true },
        },
        {
            path: '/settle',
            element: <SettlementPage />,
            meta: { requireAuthentication: true },
        },
        {
            path: '/pay',
            element: <PaymentPage />,
            meta: { requireAuthentication: true },
        },
        {
            path: '/warehouse',
            element: <WarehousePage />,
            meta: { requireAuthentication: true, requireAdministrator: true },
        },
        {
            path: '/comment',
            element: <CommentPage />,
        },
        ],
    },
    {
        path: '/login',
        element: <LoginPage />,
    },
    ]);

    // 全局路由拦截逻辑
    const AuthWrapper = ({ children }) => {
    const isAuthorized = useSelector((state) => state.user.isAuthorized);
    const isAdministrator = useSelector((state) => state.user.isAdministrator);
    const location = useLocation();
    const navigate = useNavigate();

    React.useEffect(() => {
        const { meta } = location.route || {};
        if (meta?.requireAuthentication && !isAuthorized) {
        navigate('/login', { state: { from: location.pathname } });
        } else if (meta?.requireAdministrator && !isAdministrator) {
        navigate('/');
        }
    }, [location, isAuthorized, isAdministrator]);

    return children;
    };

    export default function AppRouter() {
    return (
        <RouterProvider router={router}>
        <AuthWrapper>
            <Outlet />
        </AuthWrapper>
        </RouterProvider>
    );
    }
