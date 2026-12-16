import { Field, ErrorMessage,useField } from "formik";
import styles from "./AddContact.module.css";

function FormField({
    name,
    label,
    type,
    placeholder,
    className,
    maxLength,
    inputMode,
}) {
      const [, meta] = useField(name);
    return (
        <div className={`${className} ${meta.touched && meta.error ? styles.invalid : ""}`}>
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
