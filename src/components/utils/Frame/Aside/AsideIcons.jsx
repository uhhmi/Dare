import { NavLink } from "react-router-dom";
import PropTypes from "prop-types";

function AsideIcon ({to, iconComponent, iconName }) {
  return (
    <li>
      <NavLink 
        to={to} 
        className={({isActive}) => `flex flex-col items-center py-1 rounded-md  
          ${ isActive 
            ? "bg-bland-shadow/20 text-rose-600" 
            : "bg-bland-shadow/15 hover:bg-bland-shadow/20" }
          transition-colors duration-300 ease-in-out`}
      >
        {iconComponent}
        {iconName}
      </NavLink>
    </li>
  )
}

AsideIcon.propTypes = {
  to: PropTypes.string,
  iconComponent: PropTypes.any,
  children: PropTypes.node,
  iconName: PropTypes.string

}

export default AsideIcon