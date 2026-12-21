"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";

import { useLocale } from "@/hooks/use-locale";
import { localizeHref } from "@/lib/i18n/config";

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

/**
 * `next/link` that keeps the visitor in their language: "/the-group" becomes "/ar/the-group" on
 * an Arabic page. Use it for every link inside the site; external links pass through unchanged.
 */
export function Link({ href, ...props }: LinkProps) {
  return <NextLink href={localizeHref(href, useLocale())} {...props} />;
}
