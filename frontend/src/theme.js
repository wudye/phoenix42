import { createTheme } from '@mui/material/styles';

// 模拟 ElementUI 的默认主题（蓝色主色调）
const theme = createTheme({
  palette: {
    primary: {
      main: '#409EFF', // ElementUI 默认蓝色
      light: '#ecf5ff',
      dark: '#337ecc',
    },
    secondary: {
      main: '#67C23A', // ElementUI 成功色
    },
    error: {
      main: '#F56C6C', // ElementUI 错误色
    },
    warning: {
      main: '#E6A23C', // ElementUI 警告色
    },
  },
  typography: {
    fontFamily: [
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
  components: {
    // 覆盖 MUI 组件默认样式以接近 ElementUI
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', // 禁用大写转换
          borderRadius: '4px', // ElementUI 默认圆角
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '4px',
          },
        },
      },
    },
  },
});

export default theme;
