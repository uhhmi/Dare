import { memo } from "react";

import { SuccessIcon, ErrorIcon, InfoIcon, WarningIcon } from "../utils/icons/UIcons.jsx";

import PropTypes from "prop-types";

const Message = ({ message, type = 'info', isVisible }) => {

  const typeClasses = {
    success: 'bg-emerald-500',
    error: 'bg-rose-500',
    info: 'bg-sky-500',
    warning: 'bg-amber-500',
  };

  const icon = {
    success: <SuccessIcon />,
    error: <ErrorIcon />,
    info: <InfoIcon />,
    warning: <WarningIcon />,
  };

  return <div className={`flex justify-center gap-4 p-4 w-full 
    font-Funnel text-center text-white tracking-wider
    rounded-md shadow-lg transition-all duration-500 ease-in-out
    ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
    ${typeClasses[type]}`}
  >
    {icon[type]}
    <span>{message}</span>
  </div>
};

const MessageContainer = memo(({ messages }) => {
  return <div className="fixed left-0 right-0 z-50 flex flex-col items-center gap-2 mx-2 sm:mx-auto my-2 sm:max-w-2xl">
      {messages.map((msg) => (
          <Message
            key={msg.id}
            type={msg.type}
            message={msg.message}
            isVisible={msg.isVisible}
          />
      ))}
    </div>
});

export default MessageContainer;

Message.propTypes = {
  message: PropTypes.string.isRequired,
  info: PropTypes.string.isRequired,
  isVisible: PropTypes.bool
};
