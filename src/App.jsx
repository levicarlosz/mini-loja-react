import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import CssGlobalPage from './01-css-global/CssGlobalPage';
import CssModulesPage from './02-css-modules/CssModulesPage';
import TailwindPage from './03-tailwind/TailwindPage';
import StyledComponentsPage from './04-styled-components/StyledComponentsPage';

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Navigate replace to="/css-global" />} />
                <Route path="/css-global" element={<CssGlobalPage />} />
                <Route path="/css-modules" element={<CssModulesPage />} />
                <Route path="/tailwind" element={<TailwindPage />} />
                <Route path="/styled-components" element={<StyledComponentsPage />} />
            </Route>
        </Routes>
    );
}

export default App;