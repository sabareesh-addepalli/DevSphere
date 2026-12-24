type ButtonProps = {
  onClick?: () => void
  label?: string
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

const Button: React.FC<ButtonProps> = ({ onClick, label, className, type = 'button' }) => {
  return (
    <button
      type={type}
      className={`w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-10 px-15 rounded ${className || ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default Button
