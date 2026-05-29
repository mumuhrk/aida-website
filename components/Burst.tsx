'use client';

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
} from 'react';
import { burst } from '@/lib/burst';

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode };
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode };

export function BurstLink({ children, onClick, ...rest }: LinkProps) {
  return (
    <a
      {...rest}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        burst(e);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}

export function BurstButton({ children, onClick, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      {...rest}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        burst(e);
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}
