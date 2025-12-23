import { useCallback, useContext } from 'react';
import { MessageContext } from "../../context/MessageContext.jsx";

const useMessages = () => {
  
  const { messages, setMessages, timers } = useContext(MessageContext);

  const clearMessageTimers = useCallback((id) => {
    
    if (timers.current[id]) {
      const { hideTimer, removeTimer } = timers.current[id];
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
      delete timers.current[id];
    }
  }, [timers]);

  const showMessage = useCallback(({ type, message, duration = 3000 }) => {
    const id = crypto.randomUUID();
    setMessages((prev) => [...prev, { id, type, message, isVisible: true }]);

    // Step by step guide <below>
    
    // Previous timer clean-up
    clearMessageTimers(id);

    // New Timers
    const hideTimer = setTimeout(() => {
      setMessages((prev) => 
        prev.map((msg) => msg.id === id ? { ...msg, isVisible: false } : msg)
      );
    }, duration);

    const removeTimer = setTimeout(() => {
      setMessages((prev) => prev.filter((msg) => msg.id !== id));
      delete timers.current[id];
    }, duration + 500);

    // new timers storage
    timers.current[id] = { hideTimer, removeTimer };

    return id; // For manual removal, not while this guide is still here
  }, [clearMessageTimers, setMessages, timers])

  const removeMessage = useCallback((id) => {
    clearMessageTimers(id);
    setMessages((prev) => 
      prev.map((msg) => msg.id === id ? { ...msg, isVisible: false } : msg)
    );

    // Remove after isVisible false
    const removeTimer = setTimeout(() => {
      setMessages((prev) => prev.filter((msg) => msg.id !== id));
    }, 500);

    // Store for clean-up
    timers.current[id] = { removeTimer };
  }, [clearMessageTimers, setMessages, timers]);

  return { messages, showMessage, removeMessage };
};

export default useMessages;
