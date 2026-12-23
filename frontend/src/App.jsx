import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { useRoutes } from 'react-router';

import { MotionLazy } from './components/animate/motion-lazy';
import { useScrollToTop } from './hooks';
import routes from './routes';
import theme from './theme';

const App = () => {
    useScrollToTop();

    const appRoutes = useRoutes(routes);

    return (
        <ThemeProvider theme={theme}>
            <MotionLazy>
                {appRoutes}
                <CssBaseline />
            </MotionLazy>
        </ThemeProvider>
    );
};

export default App;
