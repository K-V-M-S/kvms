"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => String(new Date().getFullYear());
const onServer = () => "";

/** Read on the client only, so the page stays fully static. */
export function Year() {
  const year = useSyncExternalStore(subscribe, getYear, onServer);
  return <span suppressHydrationWarning>{year}</span>;
}
