import React from 'react';
import { Router, Scene, Stack } from 'react-native-router-flux';
import Inputs from './components/Input';
import Todos from './components/Todos';

const AppRoutes = () => (
    <Router>
        <Stack key="root">
            <Scene key="home" component={Inputs} title="Home" initial />
            <Scene key="about" component={Todos} title="About" />
        </Stack>
    </Router>
);

export default AppRoutes;
