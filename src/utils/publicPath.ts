import { ResolvedConfig } from 'vite';
import { NormalizedModuleFederationOptions } from './normalizeModuleFederationOptions';

/**
 * Resolves the public path for remote entries
 * @param options - Module Federation options
 * @param viteBase - Vite's base config value
 * @param originalBase - Original base config before any transformations
 * @returns The resolved public path
 */
export function resolvePublicPath(
  options: NormalizedModuleFederationOptions,
  viteBase: string,
  originalBase?: string
): string {
  // Use explicitly set publicPath if provided
  if (options.publicPath) {
    return options.publicPath;
  }

  // Handle empty original base case
  if (originalBase === '') {
    return 'auto';
  }

  // Use viteBase if available, ensuring it ends with a slash
  if (viteBase) {
    return viteBase.replace(/\/?$/, '/');
  }

  // Fallback to auto if no base is specified
  return 'auto';
}

// New Utils

export function getManifestPublicPath(
  viteConfig: ResolvedConfig,
  mfConfig: NormalizedModuleFederationOptions
): string {
  const isViteBaseDefault = !viteConfig.base || viteConfig.base === '/' || viteConfig.base === './';

  if (mfConfig.publicPath === 'auto' && !isViteBaseDefault)
    return viteConfig.base.replace(/\/?$/, '/');
  if (mfConfig.publicPath) return mfConfig.publicPath;
  if (isViteBaseDefault) return 'auto';

  return viteConfig.base.replace(/\/?$/, '/');
}

export function resolveManifestPublicPath(
  mfConfig: NormalizedModuleFederationOptions,
  viteBase: string,
  originalBase?: string
): string | 'auto' {
  if (mfConfig.publicPath) return mfConfig.publicPath;
  if (!originalBase) return 'auto';
  if (viteBase) return viteBase.replace(/\/?$/, '/');
  return 'auto';
}

export function getProxyEntryFilePublicPath(publicPath: string, filename: string) {
  if (publicPath === 'auto') return '/' + filename;

  return publicPath + filename;
}
