import { Button, type ButtonProps } from "@ui-sdk/react/button";

export function UiButton({ className = "", ...props }: ButtonProps) {
  return <Button className={`ui-btn ${className}`.trim()} {...props} />;
}
