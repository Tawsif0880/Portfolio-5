function FormTextarea({
  id,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  required,
  rows = 5,
}) {
  return (
    <div>
      <label className="form-label" htmlFor={id}>
        {label} {required ? '*' : ''}
      </label>
      <textarea
        id={id}
        className="form-control"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        rows={rows}
        required={required}
      />
      {error ? <div className="inline-error">{error}</div> : null}
    </div>
  )
}

export default FormTextarea
