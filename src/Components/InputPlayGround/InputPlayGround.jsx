import React, { useState } from 'react';
import './InputPlayGround.module.css';
import Input from "../Input/Input.jsx";

const InputPlayground = () => {
    const [inputProps, setInputProps] = useState({
        label: 'Full name',
        placeholder: 'Your name',
        description: '',
        error: '',
        variant: 'default',
        radius: 'sm',
        size: 'md',
        disabled: false,
        required: false,
        withIcon: false,
        value: ''
    });

    const handleChange = (prop) => (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setInputProps(prev => ({ ...prev, [prop]: value }));
    };

    return (
        <div className="playground-container">
            <div className="controls">
                <h2>Input Settings</h2>

                <div className="control-group">
                    <label>
                        Label:
                        <input
                            type="text"
                            value={inputProps.label}
                            onChange={handleChange('label')}
                        />
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        Placeholder:
                        <input
                            type="text"
                            value={inputProps.placeholder}
                            onChange={handleChange('placeholder')}
                        />
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        Description:
                        <input
                            type="text"
                            value={inputProps.description}
                            onChange={handleChange('description')}
                        />
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        Error message:
                        <input
                            type="text"
                            value={inputProps.error}
                            onChange={handleChange('error')}
                        />
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        Variant:
                        <select
                            value={inputProps.variant}
                            onChange={handleChange('variant')}
                        >
                            <option value="default">Default</option>
                            <option value="filled">Filled</option>
                            <option value="unstyled">Unstyled</option>
                        </select>
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        Radius:
                        <select
                            value={inputProps.radius}
                            onChange={handleChange('radius')}
                        >
                            <option value="sm">Small</option>
                            <option value="md">Medium</option>
                            <option value="lg">Large</option>
                            <option value="xl">Extra large</option>
                        </select>
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        Size:
                        <select
                            value={inputProps.size}
                            onChange={handleChange('size')}
                        >
                            <option value="sm">Small</option>
                            <option value="md">Medium</option>
                            <option value="lg">Large</option>
                        </select>
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        <input
                            type="checkbox"
                            checked={inputProps.disabled}
                            onChange={handleChange('disabled')}
                        />
                        Disabled
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        <input
                            type="checkbox"
                            checked={inputProps.required}
                            onChange={handleChange('required')}
                        />
                        Required
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        <input
                            type="checkbox"
                            checked={inputProps.withIcon}
                            onChange={handleChange('withIcon')}
                        />
                        With icon (@)
                    </label>
                </div>
            </div>

            <div className="preview">
                <h2>Input Preview</h2>
                <Input
                    label={inputProps.label}
                    placeholder={inputProps.placeholder}
                    description={inputProps.description}
                    error={inputProps.error}
                    variant={inputProps.variant}
                    radius={inputProps.radius}
                    size={inputProps.size}
                    disabled={inputProps.disabled}
                    required={inputProps.required}
                    icon={inputProps.withIcon ? <span>@</span> : null}
                    value={inputProps.value}
                    onChange={(e) => setInputProps(prev => ({ ...prev, value: e.target.value }))}
                />
            </div>
        </div>
    );
};

export default InputPlayground;