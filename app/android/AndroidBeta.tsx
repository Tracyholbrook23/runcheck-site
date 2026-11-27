"use client";

/**
 * /android - Android beta (Google Play closed test) landing page.
 *
 * Instagram, Facebook, TikTok and similar apps open links in their own
 * built-in browser. That browser is not signed in to Google, and Google
 * blocks signing in there, so the tester group and the "Become a tester"
 * page both fail. On Android we hand the page to Chrome with an intent://
 * link. Chrome is already signed in to the phone's Google account.
 *
 * If Chrome is missing, Android uses the fallback URL (?stay=1), which turns
 * the auto redirect off so it can't loop.
 */

import { useEffect, useSyncExternalStore } from "react";
import Image from "next/image";

const GROUP_URL = "https://groups.google.com/g/runcheck-android-testers";
const TEST_URL = "https://play.google.com/apps/testing/app.theruncheck";
const APP_STORE_URL =
  "https://apps.apple.com/us/app/runcheck-pickup-basketball/id6760801659";
const FALLBACK_URL = "https://www.theruncheck.app/android?stay=1";
const CHROME_INTENT =
  "intent://www.theruncheck.app/android#Intent;scheme=https;package=com.android.chrome;" +
  `S.browser_fallback_url=${encodeURIComponent(FALLBACK_URL)};end`;

const IN_APP_BROWSER =
  /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Messenger|TikTok|musical_ly|Bytedance|Snapchat|Twitter|LinkedInApp|Line\/|; wv\)/i;

type Device = "unknown" | "android" | "android-in-app" | "iphone" | "desktop";

function detect(): Device {
  const ua = navigator.userAgent;
  const android = /Android/i.test(ua);
  if (android) return IN_APP_BROWSER.test(ua) ? "android-in-app" : "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iphone";
  return "desktop";
}

const steps = [
  {
    title: "Join the beta",
    body: "Tap the button, then tap Join group.",
    button: "Join the beta",
    href: GROUP_URL,
  },
  {
    title: "Become a tester",
    body: "Come back here, tap the button, then tap Become a tester.",
    button: "Become a tester",
    href: TEST_URL,
  },
  {
    title: "Download it",
    body: "On that same page, tap Download it on Google Play, then Install. Searching the Play Store won't find it yet.",
    button: null,
    href: null,
  },
];

export default function AndroidBeta() {
  // The device never changes while the page is open, so there is nothing to subscribe to.
  const device = useSyncExternalStore<Device>(
    () => () => {},
    detect,
    () => "unknown"
  );

  useEffect(() => {
    const stay = new URLSearchParams(window.location.search).has("stay");
    if (detect() === "android-in-app" && !stay) {
      window.location.href = CHROME_INTENT;
    }
  }, []);

  return (
    <div
      className="bg-black text-white min-h-screen flex flex-col items-center px-6 py-14"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      <div className="w-full max-w-md flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <Image
            src="/runcheck-logo1.png"
            alt="RunCheck"
            width={64}
            height={64}
            priority
            style={{ borderRadius: 16 }}
          />
          <span className="text-sm font-bold tracking-[0.2em] text-orange-500">ANDROID BETA</span>
        </div>

        <div>
          <h1 className="text-4xl font-extrabold tracking-tight leading-tight">
            Get RunCheck on Android
          </h1>
          <p className="text-zinc-400 mt-3 leading-7">
            RunCheck is almost on Google Play. Google needs Android hoopers to test it first. It
            takes 2 minutes.
          </p>
        </div>

        {device === "android-in-app" && (
          <div className="rounded-2xl bg-zinc-900 p-5 flex flex-col gap-3">
            <p className="font-semibold">Open this page in Chrome first</p>
            <p className="text-sm text-zinc-400 leading-6">
              Tap the button below. If nothing happens, tap the menu (⋮) at the top and choose
              Open in Chrome or Open in browser.
            </p>
            <a
              href={CHROME_INTENT}
              className="rounded-full bg-orange-600 text-white text-center font-bold py-4 min-h-[44px]"
            >
              Open in Chrome
            </a>
          </div>
        )}

        {device === "iphone" && (
          <div className="rounded-2xl bg-zinc-900 p-5 flex flex-col gap-3">
            <p className="font-semibold">On an iPhone?</p>
            <p className="text-sm text-zinc-400 leading-6">
              This beta is for Android phones. RunCheck is already on the App Store. Have an Android too? Open this page on it.
            </p>
            <a
              href={APP_STORE_URL}
              className="rounded-full bg-white text-black text-center font-bold py-4 min-h-[44px]"
            >
              Get it on the App Store
            </a>
          </div>
        )}

        {device !== "iphone" && (
        <ol className="flex flex-col gap-4">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl bg-zinc-900 p-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-orange-600 flex items-center justify-center font-extrabold">
                  {i + 1}
                </span>
                <span className="text-xl font-bold">{step.title}</span>
              </div>
              <p className="text-zinc-300 leading-7">{step.body}</p>
              {step.href && step.button && (
                <a
                  href={step.href}
                  className="rounded-full bg-blue-600 hover:bg-blue-500 text-white text-center font-bold py-4 min-h-[44px]"
                >
                  {step.button}
                </a>
              )}
            </li>
          ))}
        </ol>
        )}

        <p className="text-sm text-zinc-500 leading-6">
          Use the Google account your phone uses for the Play Store. Keep RunCheck installed and
          open it when you hoop for the next 2 weeks. That&apos;s how Google counts you as a
          tester.
        </p>
      </div>
    </div>
  );
}
