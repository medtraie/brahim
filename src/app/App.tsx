import { useEffect } from 'react';
import { useRoutes } from 'react-router-dom';
import Layout from './Layout';
import { routes } from './routes';
import { useAppStore } from '@/store/useAppStore';

const App = () => {
  const initialize = useAppStore((state) => state.initialize);
  const content = useRoutes(routes);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return <Layout>{content}</Layout>;
};

export default App;
