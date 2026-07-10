import React, { ReactNode } from 'react';

export interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export interface PrimaryButtonProps extends BaseButtonProps {
  variant: 'primary';
}

export interface SecondaryButtonProps extends BaseButtonProps {
  variant: 'secondary';
}

export interface DestructiveButtonProps extends BaseButtonProps {
  variant: 'destructive';
  confirmMessage: string;
}

export interface GhostButtonProps extends BaseButtonProps {
  variant: 'ghost';
}

// Discriminated union for Button props as requested
export type ButtonProps =
  | PrimaryButtonProps
  | SecondaryButtonProps
  | DestructiveButtonProps
  | GhostButtonProps;

export function Button(props: ButtonProps) {
  const { children, onClick, ...rest } = props;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (props.variant === 'destructive') {
      const isConfirmed = window.confirm(props.confirmMessage);
      if (!isConfirmed) {
        e.preventDefault();
        return;
      }
    }
    if (onClick) {
      onClick(e);
    }
  };

  // Clean confirmMessage from HTML elements attribute passing
  const htmlButtonProps = { ...rest };
  if ('confirmMessage' in htmlButtonProps) {
    delete (htmlButtonProps as any).confirmMessage;
  }
  // Delete variant from html attributes
  delete (htmlButtonProps as any).variant;

  return (
    <button
      className={`btn btn-${props.variant}`}
      onClick={handleClick}
      {...htmlButtonProps}
    >
      {children}
    </button>
  );
}
