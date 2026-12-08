/**
 * Resolves an app-relative asset path ("/images/work.svg") against PUBLIC_URL,
 * so images still load if the app is deployed under a sub-path
 * (e.g. GitHub Pages: https://user.github.io/repo/).
 */
export default function assetUrl(path) {
  if (!path || /^(https?:|data:)/.test(path)) return path;
  return `${process.env.PUBLIC_URL || ''}${path}`;
}
