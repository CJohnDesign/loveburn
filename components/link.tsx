"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

// Every public page links to about 70 others through the menu and footer. The
// default Link loads all of them as soon as they are on screen, which made up
// most of the requests the host bills for. This one loads a page only when
// someone points at, focuses or touches its link, so clicks still open fast.
export default function Link({ onMouseEnter, onFocus, onTouchStart, ...props }: ComponentProps<typeof NextLink>) {
  const [wanted, setWanted] = useState(false);
  return (
    <NextLink
      {...props}
      prefetch={wanted ? null : false}
      onMouseEnter={(e) => {
        setWanted(true);
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        setWanted(true);
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        setWanted(true);
        onTouchStart?.(e);
      }}
    />
  );
}
