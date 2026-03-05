const Button = ({ children }: { children: React.ReactNode }) => {
  return (
    <button className="flex btn-base items-center btn-colors">
      {children}
    </button>
  );
};

export default Button;
