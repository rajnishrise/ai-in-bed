/**
 * Scheduled publishing. Blog posts and release notes dated in the future are
 * left out of the build until their day (UTC). The GitHub Action in
 * .github/workflows/scheduled-publish.yml rebuilds the site on those days, so
 * a post written in advance goes live on its date by itself.
 *
 * Preview everything locally with PUBLISH_ALL=1 npm run build.
 */
export const BUILD_DAY = new Date().toISOString().slice(0, 10);

export const isLive = (date: string) => process.env.PUBLISH_ALL === "1" || date <= BUILD_DAY;
