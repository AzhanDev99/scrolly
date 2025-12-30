type TypographyVariant =
  | "Mainheading"
  | "subheading"
  | "buttontext"
  | "normalvariant"
  | "body";

interface TypographyProps {
  variant?: TypographyVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<TypographyVariant, string> = {
Mainheading: "text-4xl sm:text-6xl gradient-heading urban",
buttontext:"text-sm sm:text-2xl font-semibold text-[var(--button-text)] urban",
subheading:"text-sm sm:text-xl urban text-[var(--text-white)] font-normal",
normalvariant:"urban",
  body: "text-sm sm:text-base text-[rgb(var(--text-secondary))] urban",

};

const Typography = ({
  variant = "body",
  children,
  className = "",
}: TypographyProps) => {
  return (
    <p className={`${variantClasses[variant]} ${className}`}>
      {children}
    </p>
  );
};

export default Typography;
