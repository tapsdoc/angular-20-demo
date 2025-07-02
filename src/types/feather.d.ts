/**
 * Type definitions for Feather Icons
 * https://feathericons.com/
 */

interface FeatherIcon {
  /**
   * Converts the icon to an SVG string
   * @param attrs Optional attributes to add to the SVG element
   */
  toSvg(attrs?: Record<string, string>): string;
}

interface FeatherIcons {
  [key: string]: FeatherIcon;
}

interface Feather {
  /**
   * Object containing all available icons
   */
  icons: FeatherIcons;

  /**
   * Replaces all elements with the data-feather attribute with SVG
   */
  replace(options?: Record<string, unknown>): void;
}

declare const feather: Feather;
