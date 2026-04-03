import "@testing-library/jest-dom/vitest";
import { createElement } from "react";
import type { ImgHTMLAttributes, ReactNode } from "react";
import { vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string | { pathname?: string };
    children: ReactNode;
  }) => {
    const resolvedHref = typeof href === "string" ? href : href.pathname || "";

    return createElement("a", { href: resolvedHref, ...props }, children);
  },
}));

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    ...props
  }: {
    src: string | { src?: string };
    alt: string;
  } & ImgHTMLAttributes<HTMLImageElement> & {
    priority?: boolean;
    loader?: unknown;
    quality?: number;
    fill?: boolean;
    blurDataURL?: string;
    placeholder?: string;
    unoptimized?: boolean;
  }) => {
    const resolvedSrc = typeof src === "string" ? src : src.src || "";
    const imageProps = { ...props } as Record<string, unknown>;

    delete imageProps.priority;
    delete imageProps.loader;
    delete imageProps.quality;
    delete imageProps.fill;
    delete imageProps.blurDataURL;
    delete imageProps.placeholder;
    delete imageProps.unoptimized;

    return createElement("img", { src: resolvedSrc, alt, ...imageProps });
  },
}));
