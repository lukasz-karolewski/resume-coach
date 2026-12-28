import type { SVGProps } from "react";

/**
 * The product mark: an R standing on a caret, the mark an editor makes to say
 * "add this here". The bowl follows the text color; the caret stays red.
 * `assets/icon/caret/` holds the same shapes on a tile for the app icons.
 */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="4 4 56 56" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 6H36A15 15 0 0 1 36 36H12ZM23 15.5V26.5H34.5A5.5 5.5 0 0 0 34.5 15.5Z"
      />
      <path className="fill-brand-mark" d="M31 34 55 58H42L31 47 20 58H7Z" />
    </svg>
  );
}
