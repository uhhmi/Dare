import { memo } from "react";

import PropTypes from "prop-types";

const Message = ({ message, type = 'info', isVisible }) => {

  const typeClasses = {
    success: 'bg-emerald-500',
    error: 'bg-rose-500',
    info: 'bg-sky-500',
    warning: 'bg-amber-500',
  };

  const icon = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️',
  };

  return (
    <div
      className={`fixed top-0 left-0 right-0 flex justify-center z-50 transition-all duration-500 ease-in-out ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
    >
      <div className={`${typeClasses[type]} text-white px-6 py-3 rounded-md shadow-lg mt-4 flex items-center gap-2`}>
        <span>{icon[type]}</span>
        <span>{message}</span>
      </div>
    </div>
  );
};

const SuccessMessage = ({ message, isVisible, duration }) => {
  return <Message 
      type="success" 
      message={message} 
      duration={duration}
      isVisible={isVisible}
    />
};

const ErrorMessage = ({ message, isVisible, duration }) => {
  return <Message 
      type="error" 
      message={message} 
      duration={duration}
      isVisible={isVisible}
  />
};

const MessageContainer = memo(({ messages }) => {
  return <>
      {messages.map((msg) => (
        msg.type === 'success' ? (
          <SuccessMessage
            key={msg.id}
            message={msg.message}
            isVisible={msg.isVisible}
            duration={3000}
          />
        ) : (
          <ErrorMessage
            key={msg.id}
            message={msg.message}
            isVisible={msg.isVisible}
            duration={3000} 
          />
        )
      ))}
    </>
});

export default MessageContainer;

Message.propTypes = {
  message: PropTypes.string.isRequired,
  info: PropTypes.string.isRequired,
  isVisible: PropTypes.bool
};

SuccessMessage.propTypes = {
  message: PropTypes.string.isRequired,
  isVisible: PropTypes.bool,
  duration: PropTypes.any
};

ErrorMessage.propTypes = {
  message: PropTypes.string.isRequired,
  isVisible: PropTypes.bool,
  duration: PropTypes.any
};
