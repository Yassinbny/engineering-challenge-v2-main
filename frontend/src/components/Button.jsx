export const Button = ({ onClick, children, className, ...props }) => {
  return (
    <button
      onClick={onClick}
      {...props}
      className={` ${className} cursor-pointer border bg-slate-500 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-xl`}
    >
      {children}
    </button>
  );
};
