import { createContext, useState, useRef } from "react";
import PropTypes from "prop-types";

// eslint-disable-next-line react-refresh/only-export-components
export const MessageContext = createContext();

export function MessageProvider ({ children }) {
  const [ messages, setMessages ] = useState([]);
  const timers = useRef({});
  
  return <MessageContext.Provider
    value={{
      messages,
      setMessages,
      timers
    }}
    >
      {children}
    </MessageContext.Provider>
};

MessageProvider.propTypes = {
  children: PropTypes.node
};