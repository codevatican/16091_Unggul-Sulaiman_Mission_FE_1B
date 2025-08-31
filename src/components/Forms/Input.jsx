import FormLabel from "./Label.jsx";

export default function FormInputText({
  label,
  id,
  name,
  placeholder,
  value,
  type = "text",
  onChange,
}) {
  return (
    <FormLabel label={label}>
      <div className="relative mt-2">
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="border border-secondary outline-0 focus:border-primary rounded-full px-3 py-2 w-full text-base font-normal font-myfont text-gray-600 placeholder-gray-400"
        />
      </div>
    </FormLabel>
  );
}
