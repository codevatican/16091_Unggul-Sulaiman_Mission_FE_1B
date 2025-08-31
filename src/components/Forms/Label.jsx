export default function FormLabel({ label = "Form Label", children }) {
  return (
    <label className="text-white font-normal text-lg font-myfont">
      {label}
      {children}
    </label>
  );
}
