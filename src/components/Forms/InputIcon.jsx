import { useState } from "react";
import Label from "./Label.jsx";
import EyeOn from "../../assets/eye-on.svg";
import EyeOff from "../../assets/eye-off.svg";
import PrimaryButton from "../Buttons/PrimaryButton.jsx";

export default function FormInputTextWithIcon({
  label,
  id,
  name,
  placeholder,
  value,
  type = "text",
  onChange,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === "password";
  const inputType = isPasswordType ? (showPassword ? "text" : "password") : type;

  return (
    <Label label={label}>
      <div className="relative mt-2">
        <input
          id={id}
          name={name}
          type={inputType}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="border border-secondary outline-0 focus:border-primary rounded-full px-3 py-2 w-full text-base font-normal font-myfont text-gray-800 placeholder-gray-400"
        />
        {isPasswordType && (
          <PrimaryButton
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-3 right-3 w-5 h-5 text-gray-500"
          >
            <img src={showPassword ? EyeOff : EyeOn} alt="toggle" />
          </PrimaryButton>
        )}
      </div>
    </Label>
  );
}
