/**
 * Responsive container primitive aligned with mobile-first breakpoints.
 */
export function Container({
  children,
  size = 'lg',
  className = '',
  as: Component = 'div',
  ...props
}) {
  const classes = [
    'container',
    size ? `container--${size}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
