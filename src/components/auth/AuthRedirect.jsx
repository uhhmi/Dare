import { Navigate } from 'react-router-dom';

import  useAuth  from '../../hooks/useAuth.js';

import PropTypes from 'prop-types';

const AuthRedirect = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AuthRedirect;

AuthRedirect.propTypes = {
  children: PropTypes.node
};
