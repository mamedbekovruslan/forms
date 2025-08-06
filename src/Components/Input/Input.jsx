import './Input.module.css';

const Input = ({
                   label,
                   placeholder,
                   type = 'text',
                   required = false,
                   disabled = false,
                   error = '',
                   variant = 'default',
                   radius = 'sm',
                   size = 'md',
                   icon,
                   value,
                   onChange,
                   ...props
               }) => {
    const inputClasses = [
        'input',
        `input--${variant}`,
        `input--radius-${radius}`,
        `input--size-${size}`,
        error && 'input--error',
        disabled && 'input--disabled'
    ].filter(Boolean).join(' ');

    return (
        <div className="input-container">
            {label && (
                <label className="input-label">
                    {label}
                    {required && <span className="input-required"> *</span>}
                </label>
            )}
            <div className="input-wrapper">
                {icon && <span className="input-icon">{icon}</span>}
                <input
                    className={inputClasses}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    {...props}
                />
            </div>
            {error && <div className="input-error-message">{error}</div>}
        </div>
    );
};

export default Input;