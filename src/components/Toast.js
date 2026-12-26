import React, { useEffect } from "react";

function Toast({ message, setMessage }) {
  useEffect(() => {
    if (message) {
      setTimeout(() => setMessage(""), 2000);
    }
  }, [message]);

  if (!message) return null;

  return <div className="toast">{message}</div>;
}

export default Toast;