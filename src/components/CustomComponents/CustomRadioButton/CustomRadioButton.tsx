/* Import styling */
import './CustomRadioButton.scss';

type CustomRadioButtonProps = {
    option: { option: string, description: string, value: string },
    checked?: boolean,
    onChangeHandler?: () => void;
    name: string;
    inputId: string;
    active: boolean
}

export const CustomRadioButton = ({ onChangeHandler, checked, option, name, inputId, active }: CustomRadioButtonProps) => {
    return (
        <div className={"radio-button-item" + ' ' + (active ? 'active' : '')}>
            <input
                type="radio"
                name={name}
                id={inputId}
                checked={checked}
                onChange={onChangeHandler}
                className="radio-button-checkbox"
                value={option.value}
            />
            <label htmlFor={inputId} className="radio-button-filter-label">
                <span className="radio-button-title">{option.option}</span>
                <span className="radio-button-description">{option.description}</span>
            </label>
        </div>
    )
}