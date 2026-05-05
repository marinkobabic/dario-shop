import type { HTMLAttributes, ReactNode } from "react";

type SurfaceTone = "base" | "raised" | "glass";

type SurfaceProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  tone?: SurfaceTone;
};

export function Surface({ children, className = "", tone = "base", ...props }: SurfaceProps) {
  return (
    <div {...props} className={`ds-surface ds-surface--${tone} ${className}`.trim()}>
      {children}
    </div>
  );
}
