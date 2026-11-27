import Link from "next/link";

/* Footer banner for Android users. Sends them to the beta instructions at /android. */
export function AndroidSignup() {
  return (
    <div className="rc-android">
      <p>
        <strong>On Android?</strong> Join the beta and get RunCheck before it hits Google Play.
      </p>
      <Link href="/android" className="rc-android-cta">
        Join the beta
      </Link>
    </div>
  );
}
