import { useCallback, useContext } from 'react';
import { MessageContext } from "../../context/MessageContext.jsx";

const MAX_MESSAGES = 4;

const useMessages = () => {
  
  const { messages, setMessages, timers } = useContext(MessageContext);

  // HELPERS

  const hideMessage = useCallback((id) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id ? { ...msg, isVisible: false } : msg
      )
    );
  }, [setMessages]);

  const deleteMessage = useCallback((id) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
    delete timers.current[id];
  }, [setMessages, timers]);

  const clearMessageTimers = useCallback((id) => {
    const timersForId = timers.current[id];
    if (!timersForId) return;

    Object.values(timersForId).forEach(clearTimeout);
    delete timers.current[id];
  }, [timers]);

  // ORCHESTRATION

  const scheduleMessageLifecycle = useCallback((id, duration) => {
      clearMessageTimers(id);

      const hideTimer = setTimeout(() => {
        hideMessage(id);
      }, duration);

      const removeTimer = setTimeout(() => {
        deleteMessage(id);
      }, duration + 500);

      timers.current[id] = { hideTimer, removeTimer };
    },
    [clearMessageTimers, hideMessage, deleteMessage, timers]
  );

  // METHODS

  const showMessage = useCallback(({ type, message, duration = 3000 }) => {
    const id = crypto.randomUUID();

    setMessages((prev) => {
      if (prev.length >= MAX_MESSAGES) {
        const oldest = prev[0];
        hideMessage(oldest.id);
        scheduleMessageLifecycle(oldest.id, 0);
      }

      return [...prev, { id, type, message, isVisible: true }];
    });

    scheduleMessageLifecycle(id, duration);
    return id;

  },[hideMessage, scheduleMessageLifecycle, setMessages]);

  const removeMessage = useCallback((id) => {
    clearMessageTimers(id);
    hideMessage(id);

    const removeTimer = setTimeout(() => {
      deleteMessage(id);
    }, 500);

    timers.current[id] = { removeTimer };

  },[clearMessageTimers, hideMessage, deleteMessage, timers]);


  return { messages, showMessage, removeMessage };
};

export default useMessages;
