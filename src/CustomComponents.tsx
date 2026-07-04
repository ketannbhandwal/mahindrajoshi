import type { ReactNode, HTMLAttributes } from "react";

export const FallbackComponent = (props: HTMLAttributes<HTMLDivElement>) => {
  return <div {...props} />;
};

export function TextComponent({
  children,
}: {
  children: ReactNode[];
  className?: string;
}) {
  return children;
}
