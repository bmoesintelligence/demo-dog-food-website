/**
 * Encoder quality for the sharp images plugin, used per call site:
 *     {% getUrl "/assets/images/x.jpg" | resize({...}) | avif(codec.avif) %}
 *
 * ⚠ This does NOT belong in src/config/plugins/images.js. That object is the
 * plugin's OPTIONS (urlPath, outputDir, cacheStrategy, autoRotate); it has no
 * quality key and ignores one silently. Quality is an argument to the per-call
 * filter, which is why it lives here.
 *
 * ⚠ A bare `| avif` takes the plugin's q75 default, which comes out LARGER than
 * the webp beside it. Since <source type="image/avif"> is listed first, every
 * modern browser then downloads the bigger file. Always pass codec.avif.
 *
 * 55 is a floor carried over from shorelinewebdesign.com, where it was measured:
 * below about q50 photo and screenshot cases become visibly worse than the webp
 * fallback, which defeats the point of offering avif at all. Re-measure here if
 * this site turns out to be photo-led.
 */
module.exports = {
    avif: { quality: 55 },
    webp: { quality: 70 },
    jpeg: { quality: 80 },
};
