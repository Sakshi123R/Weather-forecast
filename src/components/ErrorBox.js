import React from "react";

function ErrorBox({ message }) {
  return (
    <div className="error-box" role="alert">
      <strong>Error:</strong> {message}
    </div>
  );
}

export default ErrorBox;
