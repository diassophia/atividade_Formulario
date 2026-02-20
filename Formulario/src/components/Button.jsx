import "./Button.css";

function Button({ text, onClick, type = "button", disabled }) {
  return (
    <button
      className="custom-button"
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
}

export default Button;