type CheckBoxProps = {
  label?: string
  checked?: boolean
  name?: string
  onChange?: React.ChangeEventHandler<HTMLInputElement>
}

const CheckBox: React.FC<CheckBoxProps> = ({ label, checked, onChange, name }) => {
  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        name={name}
        id={label?.toLowerCase().replace(' ', '-') || 'checkbox'}
        checked={checked}
        onChange={onChange}
        className="w-20 h-20 accent-brand-700 bg-gray-100 border-gray-300 focus:ring-brand-500 focus:ring-2 rounded"
      />
      <label
        htmlFor={label?.toLowerCase().replace(' ', '-') || 'checkbox'}
        className="ml-5 text-sm font-medium text-text-primary"
      >
        {label}
      </label>
    </div>
  )
}
export default CheckBox
