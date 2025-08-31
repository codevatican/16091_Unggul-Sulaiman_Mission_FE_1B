export default function SecondaryButton({ label, type = "button", onClick, className = "", iconSrc }) {
  return (
    <button type={type} onClick={onClick} className={className}>
      {iconSrc ? <img src={iconSrc} alt="" /> : null}
      {label}
    </button>
  );
}
