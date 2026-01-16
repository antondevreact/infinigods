import { FC, ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import "./button.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export const Button: FC<ButtonProps> = ({
  loading = false,
  children,
  disabled,
  className = "",
  ...props
}) => (
  <button
    {...props}
    disabled={loading || disabled}
    className={`button ${loading ? "button--loading" : ""} ${className}`}
  >
    <span className="button__content">{children}</span>

    {loading && (
      <span className="button__spinner">
        <Loader2 size={18} />
      </span>
    )}
  </button>
);
