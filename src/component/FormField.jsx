import { Field, ErrorMessage } from "formik";

function FormField({
    name,
    label,
    type,
    placeholder,
    className,
    maxLength,
    inputMode,
}) {
    return (
        <div className={className}>
            <label htmlFor={name}>{label}</label>

            <Field
                id={name}
                name={name}
                type={type || "text"}
                placeholder={placeholder}
                maxLength={maxLength}
                inputMode={inputMode}
            />

            <ErrorMessage name={name} component="p" />
        </div>
    );
}

export default FormField;
