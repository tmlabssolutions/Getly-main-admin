import React from "react";
import { Button as MantineButton, ButtonProps as MantineButtonProps } from "@mantine/core";

interface ButtonProps {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  children?: React.ReactNode;
  text?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  variant?: "filled" | "outline" | "light" | "subtle" | "default" | "white" | "gradient";
  color?: MantineButtonProps["color"];
  style?: React.CSSProperties;
  disabled?: boolean;
  textStyle?: React.CSSProperties;
  loading?: boolean;
  rounded?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
  fullWidth?: boolean;
  size?: MantineButtonProps["size"];
}

const Button: React.FC<ButtonProps> = React.memo(
  ({
    onClick,
    children,
    text,
    icon,
    iconPosition = "left",
    variant = "filled",
    color = "blue",
    style,
    disabled = false,
    textStyle,
    loading = false,
    rounded = false,
    type = "button",
    className = "",
    fullWidth = true,
    size = "md",
  }) => {
    return (
      <MantineButton
        type={type}
        onClick={onClick}
        disabled={disabled}
        loading={loading}
        leftSection={iconPosition === "left" ? icon : undefined}
        rightSection={iconPosition === "right" ? icon : undefined}
        variant={variant}
        color={color}
        style={style}
        className={className}
        fullWidth={fullWidth}
        radius={rounded ? "xl" : "md"}
        size={size}
      >
        {text && <span style={textStyle}>{text}</span>}
        {children}
      </MantineButton>
    );
  }
);

Button.displayName = "Button";

export default Button; 