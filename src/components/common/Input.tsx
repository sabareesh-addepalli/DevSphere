type InputProps = {
  label?: string
  value?: string
  onChange?: React.ChangeEventHandler<HTMLInputElement>
  placeholder?: string
  autoComplete?: string
  type?: string
  InputContainerClassName?: string
  InputClassName?: string
  error?: string
  name?: string
}

const Input: React.FC<InputProps> = ({
  type = 'text',
  label,
  value,
  onChange,
  placeholder = '',
  autoComplete = 'off',
  InputContainerClassName = '',
  InputClassName = '',
  error,
  name,
}) => {
  return (
    <div className={`w-full flex flex-col mb-25 ${InputContainerClassName}`}>
      <label
        htmlFor={`${label?.toLowerCase().replace(' ', '-') || 'input'}`}
        className="block text-sm font-large text-text-primary mb-4"
      >
        {label}
      </label>
      <input
        type={type}
        id={`${label?.toLowerCase().replace(' ', '-') || 'input'}`}
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`w-full border border-brand-600 rounded py-10 px-4 focus:outline-none focus:ring-0 focus:ring-brand-500 ${InputClassName} ${error ? 'border-red-500' : 'border-brand-100 hover:border-brand-700'}`}
      />
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  )
}

export default Input
