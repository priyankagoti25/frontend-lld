import React from "react";

interface ButtonProps {
  label?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  children?: React.ReactNode;
  type?: React.ComponentProps<"button">["type"];
}

const Button = ({
  type = "button",
  label,
  className,
  children,
  onClick,
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`cursor-pointer ${className ? className : ""}`}
    >
      {children || label}
    </button>
  );
};

export default Button;
