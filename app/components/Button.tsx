'use client';

interface Props {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'sm';
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export default function Button({
  children,
  variant = 'secondary',
  size = 'default',
  onClick,
  type = 'button',
}: Props) {
  const cls = [
    'btn-17',
    variant === 'primary' ? 'btn-17-gold' : '',
    size === 'sm'         ? 'btn-17-sm'   : '',
  ].filter(Boolean).join(' ');

  return (
    <button type={type} className={cls} onClick={onClick}>
      <span className="text-container">
        <span className="text">{children}</span>
      </span>
    </button>
  );
}
