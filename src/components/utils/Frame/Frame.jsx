import { useLocation } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";

import Nav from "./Nav.jsx";
import Aside from "./Aside/Aside.jsx";
import Footer from "./Footer.jsx";

import useAuth from "../../../hooks/useAuth.js";

import PropTypes from "prop-types";

function Frame ({ children }) {
  const { isAuthenticated } = useAuth();
  const [ asideState, setAside ] = useState(false);
  const { pathname } = useLocation();

const toggleAside = useCallback(() => setAside(prevState => !prevState), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return <div className="flex flex-col">
    <Nav toggleAside={toggleAside}/>
    { isAuthenticated && <Aside asideState={asideState}/> }
    <main className="flex-1 my-5 py-5 canvas">{children}</main>
    <Footer />
  </div>
};

export default Frame;

Frame.propTypes = {
  children: PropTypes.node
};
