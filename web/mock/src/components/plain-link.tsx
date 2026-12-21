import type { ComponentProps } from "react";
import { route } from "@/lib/base-path";

export default function PlainLink({ href, ...props }: ComponentProps<"a">) {
  return <a {...props} href={href === undefined ? undefined : route(href)} />;
}
