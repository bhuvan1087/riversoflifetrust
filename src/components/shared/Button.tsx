import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  ariaCurrent?: "page";
};

export function Button({ href, children, variant = "primary", className = "", ariaCurrent }: ButtonProps) {
  return (
    <Link className={`button button-${variant}${className ? ` ${className}` : ""}`} href={href} aria-current={ariaCurrent}>
      {children}
    </Link>
  );
}
