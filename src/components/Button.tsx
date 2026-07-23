import type { ComponentPropsWithoutRef } from "react";

type BaseProps = {
  variant?: "primary" | "ghost";
  className?: string;
  children: React.ReactNode;
};

type ButtonAsAnchor = BaseProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children"> & {
    href: string;
  };

type ButtonAsButton = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonProps = ButtonAsAnchor | ButtonAsButton;

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 min-h-11 font-sans text-sm font-medium tracking-wide transition-colors duration-200 ease-[cubic-bezier(0.25,1,0.5,1)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary:
    "bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active focus-visible:outline-primary-hover",
  ghost:
    "border border-ink/25 text-ink hover:border-ink/60 focus-visible:outline-ink/60",
};

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (props.href) {
    return (
      <a className={classes} {...(props as ButtonAsAnchor)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as ButtonAsButton)}>
      {children}
    </button>
  );
}
