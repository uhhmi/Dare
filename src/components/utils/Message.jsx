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
      <div className={`flex items-center gap-2 m-4 p-4 font-semibold text-white rounded-md shadow-lg ${typeClasses[type]}`}>
        <span>{icon[type]}</span>
        <span>{message}</span>
      </div>
    </div>
  );
};

const MessageContainer = memo(({ messages }) => {
  return <>
      {messages.map((msg) => (
          <Message
            key={msg.id}
            type={msg.type}
            message={msg.message}
            isVisible={msg.isVisible}
          />
      ))}
    </>
});

export default MessageContainer;

Message.propTypes = {
  message: PropTypes.string.isRequired,
  info: PropTypes.string.isRequired,
  isVisible: PropTypes.bool
};
