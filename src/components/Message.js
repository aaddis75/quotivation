import { useEffect } from "react";

const Message = ({ messageText, removeMessage }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      removeMessage();
    }, 1500);
    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="message">
      <p>{messageText}</p>
      <span className="close-message" onClick={removeMessage}>
        X
      </span>
    </div>
  );
};

export default Message;
