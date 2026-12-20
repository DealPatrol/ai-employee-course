import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: "note" | "example" | "warning";
  title?: string;
  children: ReactNode;
}) {
  const fallback = type === "example" ? "Example" : type === "warning" ? "Read this carefully" : "Note";
  return (
    <aside className={`callout callout-${type}`}>
      <p className="callout-kicker">{title || fallback}</p>
      <div className="space-y-3">{children}</div>
    </aside>
  );
}

function MdxLink({ href = "", children, ...props }: ComponentProps<"a">) {
  if (href.startsWith("/templates/")) {
    // Template downloads are a route handler, not a page: use a plain link.
    return (
      <a href={href} download {...props}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http://") || href.startsWith("https://");
  return (
    <a href={href} {...props} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

function MdxPre(props: ComponentProps<"pre">) {
  return <pre {...props} className={`lesson-pre ${props.className ?? ""}`} />;
}

export const mdxComponents = {
  Callout,
  a: MdxLink,
  pre: MdxPre,
};
