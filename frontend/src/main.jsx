import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'


import theme from './theme'; // 导入主题配置
import { ThemeProvider } from '@mui/material/styles';



window.onerror = function (message, source, lineno, colno, error) {
  store.dispatch({type: 'notification/setException', payload: error});
  console.error("Global error caught: ", message, source, lineno, colno, error);
  return true; // Prevents the firing of the default event handler
}
// async function enableMocking() {
// // if in production, do not enable mocking
//   if (process.env.NODE_ENV !== "development") {
//     return;
//   }

//   const { worker } = await import("./api/mock/browser")

//   return worker.start();
// }
// enableMocking().then(() => {

// })


  createRoot(document.getElementById('root')).render(
    
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <StrictMode>
          <App />
        </StrictMode>,
      </ThemeProvider>
    </Provider>
  );