/**
 * Soft-rounded, elevated surface card primitive.
 */
export function Surface({
  children,
  spacious = false,
  className = '',
  as: Component = 'section',
  ...props
}) {
  const classes = [
    'surface-card',
    spacious ? 'surface-card--spacious' : '',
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
