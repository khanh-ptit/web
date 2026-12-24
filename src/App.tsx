import { ConfigProvider } from 'antd';
import { AllRoutes } from './components/AllRoutes';
import { getAntdTheme } from './config/theme.config';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function ThemedApp() {
  const { mode } = useTheme();
  return (
    <ConfigProvider theme={getAntdTheme(mode)}>
      <AllRoutes />
    </ConfigProvider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  );
}

export default App;
