import React from 'react';
import { Box, Container, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import NavigationBar from './NavigationBar';
import Copyright from './Copyright';
import { Outlet } from 'react-router-dom';

// // Material UI 主题配置
// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#1976d2', // 默认主色
//     },
//   },
// });

const Navbar = () => {
  // return (
  //   <ThemeProvider theme={theme}>
  //     <CssBaseline />
  //     <Box className="flex flex-col min-h-screen">
  //       {/* Header */}
  //       <Box component="header" className="bg-white shadow-sm">
  //         <NavigationBar />
  //       </Box>

  //       {/* Main Content */}
  //       <Container
  //         component="main"
  //         className="flex-grow p-10 mx-auto text-center"
  //         sx={{ maxWidth: '1320px' }}
  //       >
  //         {/* 路由内容 */}
  //         <Box className="container">
  //           {/* 这里替换为 React Router 的 <Outlet /> */}
  //         </Box>
  //       </Container>

  //       {/* Footer */}
  //       <Box component="footer" className="bg-gray-100 py-4">
  //         <Copyright />
  //       </Box>
  //     </Box>
  //   </ThemeProvider>
  // );

  return (
    <Box className="min-h-screen flex flex-col">
    {/* Header */}
    <Box component="header">
      <NavigationBar />
    </Box>
    {/* Main Content */}
    <Container maxWidth="lg" className="flex-1 my-10 text-center" sx={{ width: 1320 }}>
    </Container>
    {/* Footer */}
    <Box component="footer" className="mt-auto">
      <Copyright />
    </Box>
  </Box>
  );
};

export default Navbar;
