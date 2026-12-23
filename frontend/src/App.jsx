import { useRoutes } from 'react-router';

import routes from './routes';

const App = () => {
    const appRoutes = useRoutes(routes);

    return <div>{appRoutes}</div>;
};

export default App;
