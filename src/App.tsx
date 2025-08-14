import { lazy, memo } from "react";
import { useRoutes } from "react-router-dom";
const Home = lazy(() => import("./pages/home"));
const About = lazy(() => import("./pages/about"));
const Contact = lazy(() => import("./pages/contact"));
const Header = lazy(() => import("./components/header"));

const App = () => {
  return (
    <div className="App">
      <Header />
      {useRoutes([
        { path: "/", element: <Home /> },
        { path: "/contact", element: <Contact /> },
        { path: "/about", element: <About /> },
      ])}
    </div>
  );
};

export default memo(App);
