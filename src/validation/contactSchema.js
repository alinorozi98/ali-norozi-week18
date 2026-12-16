
import * as Yup from "yup";

const convertToEnglish = (value = "") => {
    return value
        .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
        .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));
};

const contactSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(7, "لطفا حداقل 7 کاراکتر وارد کنید.")
        .required("لطفا نام مخاطب را وارد کنید."),

    email: Yup.string()
        .trim()
        .email("یک ایمیل معتبر وارد کنید.")
        .required("لطفا ایمیل مخاطب را وارد کنید."),

    work: Yup.string()
        .trim()
        .required("لطفا شغل مخاطب را وارد کنید."),

    phone: Yup.string()
        .required("لطفا شماره همراه را وارد کنید.")
        .test(
            "valid-phone",
            "شماره معتبر وارد کنید.",
            (value = "") => /^09\d{9}$/.test(convertToEnglish(value.trim()))
        ),
});

export default contactSchema;
