import { Formik, Form } from "formik";
import styles from "./AddContact.module.css";
import contactSchema from "../validation/contactSchema";
import FormField from "./FormField";

const emptyContact = {
    name: "",
    email: "",
    work: "",
    phone: "",
};

function AddContact({ initialValues, cancelHandler, addedHandler, editId }) {
    return (
        <div>
            <Formik
                initialValues={initialValues || emptyContact}
                validationSchema={contactSchema}
                enableReinitialize
                validateOnMount
                onSubmit={addedHandler}
            >
                {({ isValid }) => (
                    <Form className={styles.contact} noValidate>
                        <span onClick={cancelHandler}>🪪</span>

                        <FormField
                            name="name"
                            label="نام و نام خانوادگی :"
                            placeholder="نام و نام خانوادگی را وارد کنید"
                            className={styles.name}
                        />

                        <FormField
                            name="email"
                            label="ایمیل :"
                            type="email"
                            placeholder="example@gmail.com"
                            className={styles.email}
                        />

                        <FormField
                            name="work"
                            label="شغل :"
                            placeholder="شغل خود را وارد کنید"
                            className={styles.work}
                        />

                        <FormField
                            name="phone"
                            label="تلفن همراه :"
                            type="tel"
                            placeholder="09123456789"
                            className={styles.phone}
                            maxLength={11}
                            inputMode="numeric"
                        />

                        <button type="submit" disabled={!isValid}>
                            {editId ? "ویرایش" : "افزودن"}
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
}

export default AddContact;
