export default function PrimaryButton({ label, type = "button", onClick, className = "", children, iconSrc }) {
  return (
    <button type={type} onClick={onClick} className={className}>
      {iconSrc ? <img src={iconSrc} alt="" /> : null}
      {label}
      {children}
    </button>
  );
}
