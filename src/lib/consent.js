// The visitor's cookie choice (browser only): "accepted", "declined" or "" when not chosen yet.
// Google Analytics and the Meta Pixel load only when it is "accepted".
import { useSyncExternalStore } from "react";

const KEY = "iz-cookie-consent";
const listeners = new Set();
let memory = ""; // used when the browser blocks storage
let asking = false; // the visitor reopened the settings

export function getConsent() {
  try {
    return localStorage.getItem(KEY) || memory;
  } catch {
    return memory;
  }
}

const notify = () => listeners.forEach((fn) => fn());

function subscribe(fn) {
  listeners.add(fn);
  window.addEventListener("storage", fn); // choice made in another tab
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
}

/** Removes the cookies Google Analytics and Meta set on this site. */
function clearTrackingCookies() {
  const host = location.hostname.split(".");
  const domains = ["", ...host.map((_, i) => `; domain=.${host.slice(i).join(".")}`)];
  document.cookie.split("; ").forEach((cookie) => {
    const name = cookie.split("=")[0];
    if (!/^(_ga|_gid|_gat|_fbp|_fbc)/.test(name)) return;
    domains.forEach((d) => (document.cookie = `${name}=; path=/; max-age=0${d}`));
  });
}

export function setConsent(choice) {
  const before = getConsent();
  memory = choice;
  try {
    localStorage.setItem(KEY, choice);
  } catch {}
  asking = false;
  if (choice === "declined") clearTrackingCookies(); // may be left from an earlier visit
  if (before === "accepted" && choice === "declined") {
    location.reload(); // scripts that already started can't be stopped any other way
    return;
  }
  notify();
}

export function openCookieSettings() {
  asking = true;
  notify();
}

export const useTrackingAllowed = () => useSyncExternalStore(subscribe, () => getConsent() === "accepted", () => false);
export const useShowBanner = () => useSyncExternalStore(subscribe, () => asking || !getConsent(), () => false);
