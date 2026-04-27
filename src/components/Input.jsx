export const Input = ({ type, placeholder, onChange=() => {}, ...props }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full border-dashed border-2 border-pink-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      onChange={onChange}
      {...props}
    />
  );
};
