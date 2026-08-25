/**
 * DEMO BUILD. This business does not exist.
 *
 * Every identifying value below is deliberately, obviously fake, using the
 * conventions reserved for exactly this purpose so none of it can be mistaken
 * for a real business or dialled/visited by accident:
 *   - 999-999-9999 is not a dialable number (999 is not an assigned NANP code)
 *   - example.com / "Example" is the reserved placeholder namespace (RFC 2606)
 *   - "Anytown" is not a real place
 *
 * ⚠ Do not swap any of it for a real address, number or brand, and do not
 * "improve" the name into something that sounds like a real company. The
 * Example-namespace name IS the safety mechanism: an invented but plausible pet
 * brand can collide with a business that actually exists, and this site would
 * then be an unlicensed copy of their identity sitting on a public URL.
 */
module.exports = {
    // ⚠ DISPLAY BRAND, and the one value on this site that sits OUTSIDE the
    // Example namespace described above. It comes from the design comp
    // (design/moe-balls-v5-full-page.png) rather than from the placeholder
    // conventions, and it is deliberately kept to these two fields so that
    // reverting is a two-line edit rather than a search across every section.
    //
    // Checked 2026-08-25: no dog treat brand trades as "Moe Balls". There IS a
    // real "Moe's Healthy Pets" selling dog supplements, which is adjacent but
    // not the same mark. Every contact detail below stays reserved-placeholder
    // regardless, so nothing here can be dialled, posted to or emailed.
    name: "Moe Balls",
    wordmarkScript: "good dog supply co.",
    email: "hello@example.com",
    phoneForTel: "999-999-9999",
    phoneFormatted: "(999) 999-9999",
    address: {
        lineOne: "123 Example Street",
        lineTwo: "",
        city: "Anytown",
        state: "WA",
        zip: "98000",
        country: "US",
        // Resolves to nothing - it is a search for an address that does not exist
        mapLink: "https://maps.google.com/?q=123+Example+Street+Anytown+WA+98000",
    },
    hours: "Monday – Friday, 9am – 5pm",
    socials: {
        facebook: "",
        instagram: "",
    },
    //! Make sure you include the file protocol (e.g. https://) and that NO TRAILING SLASH is included
    //
    // Netlify sets URL to the site's primary address on every build, so prefer
    // it: canonical and og:image are absolute urls built from this value, and a
    // hardcoded guess silently points them at a host that does not exist. The
    // literal below is only the fallback for local builds.
    //
    // ⚠ NEEDS CONFIRMING once the Netlify site exists - the fallback is a guess
    // at the subdomain, matching the demo-teriyaki-website pattern.
    domain: process.env.URL || "https://demo-dog-food-website.netlify.app",
    // Passing the isProduction variable for use in HTML templates
    isProduction: process.env.ELEVENTY_ENV === "PROD",
};
