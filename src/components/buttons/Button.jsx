const variantClasses = {
  brand: 'button-brand',
  outline: 'button-outline',
  ghost: 'button-ghost',
}

function Button({
  children,
  className = '',
  variant = 'brand',
  type = 'button',
  onClick,
}) {
  const variantClass = variantClasses[variant] || variantClasses.brand

  return (
    <button
      type={type}
      className={`btn ${variantClass} ${className}`.trim()}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button
