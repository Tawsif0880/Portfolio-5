function FormInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  required,
}) {
  return (
    <div>
      <label className="form-label" htmlFor={id}>
        {label} {required ? '*' : ''}
      </label>
      <input
        id={id}
        className="form-control"
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
      />
      {error ? <div className="inline-error">{error}</div> : null}
    </div>
  )
}

export default FormInput
