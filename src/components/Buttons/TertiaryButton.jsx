import GoogleIcon from "../../assets/google.svg";

export default function TertiaryButton({ label, type = "button", onClick, className = "" }) {
  return (
    <button type={type} onClick={onClick} className={className}>
      <img src={GoogleIcon} alt="Google" />
      {label}
    </button>
  );
}
