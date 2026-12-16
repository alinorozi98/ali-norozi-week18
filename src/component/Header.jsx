
import { useContext,useState} from "react"
import AddContact from "./AddContact"
import ContactList from "./ContactList"
import RemoveContact from "./RemoveContact"
import { v4 } from "uuid"
import styles from "./Header.module.css"
import { ContactInformation } from "../context/ContactContext"
import { HeaderContext } from "../context/HeaderContext";



function Header() {
    const [editingContact, setEditingContact] = useState(null);
    const [pendingContact, setPendingContact] = useState(null);
    const {
        contacts,add,setAdd,
        editId,setEditId,showEditModal,setShowEditModal,
        showAddModal,setShowAddModal,showSingleDeleteModal,setShowSingleDeleteModal,
        singleDeleteId,setSingleDeleteId,remove,setRemove,
        deleteMessage,setDeleteMessage,search,setSearch,
        addContact,updateContact,deleteContact}= useContext(ContactInformation)

const serchHandler = (event) => {
    setSearch(event.target.value)
}

const serchValue = search.toLowerCase().trim()


const searchContacts = contacts.filter((item) => {
    const itemName = (item.name ?? "").toLowerCase()
    const itemEmail = (item.email ?? "").toLowerCase()

    return itemName.includes(serchValue) || itemEmail.includes(serchValue)
})

const addHandler = () => {
    setDeleteMessage("");
    setRemove(false);
    setEditingContact(null);
    setPendingContact(null);
    setEditId(null);
    setAdd(true);
};

const editHandler = (selectedContact) => {
    setDeleteMessage("");
    setRemove(false);
    setEditingContact(selectedContact);
    setPendingContact(null);
    setEditId(selectedContact.id);
    setAdd(true);
};

const cancelHandler = () => {
    setAdd(false);
    setShowEditModal(false);
    setShowAddModal(false);
    setEditId(null);
    setEditingContact(null);
    setPendingContact(null);
};

const deleteAllHandler = () => {
    setRemove(true)
    setDeleteMessage("")
}

const closeDeleteModeHandler = () => {
    setRemove(false)
}


const addedHandler = (values) => {
    const phone = values.phone
        .replace(/[۰-۹]/g, (digit) =>
            "۰۱۲۳۴۵۶۷۸۹".indexOf(digit)
        )
        .replace(/[٠-٩]/g, (digit) =>
            "٠١٢٣٤٥٦٧٨٩".indexOf(digit)
        );

    setPendingContact({
        ...values,
        phone,
    });

    if (editId) {
        setShowEditModal(true);
    } else {
        setShowAddModal(true);
    }
};

const confirmAddHandler = async () => {
    if (!pendingContact) return;

    const newContact = {
        ...pendingContact,
        id: v4(),
    };

    const result = await addContact(newContact);

    if (result) {
        setDeleteMessage("1 مخاطب اضافه شد");
        cancelHandler();
    }
};

const cancelAddModalHandler = () => {
    setShowAddModal(false)
}



const confirmEditHandler = async () => {
    if (!pendingContact || !editId) return;

    const result = await updateContact(
        editId,
        pendingContact
    );

    if (result) {
        setDeleteMessage("مخاطب ویرایش شد");
        cancelHandler();
    }
};


const removeHandler = (id) => {
     setDeleteMessage("")
    setSingleDeleteId(id)
    setShowSingleDeleteModal(true)
}

const cancelSingleDeleteHandler = () => {
    setShowSingleDeleteModal(false)
    setSingleDeleteId(null)
}

const confirmSingleDeleteHandler = async () => {

    const result = await deleteContact(singleDeleteId);

    if (result) {
        setShowSingleDeleteModal(false);
        setSingleDeleteId(null);
        setDeleteMessage("1 مخاطب حذف شد");
    }
};


if (add) {
    return (
        <HeaderContext.Provider value={{ cancelHandler,addedHandler}}>
        <>
            <AddContact initialValues={editingContact} cancelHandler={cancelHandler} addedHandler={addedHandler} editId={editId}/>

            {showEditModal && (
                <div className={styles.modalBox}>
                    <div className={styles.modal}>
                        <p>شما در حال ویرایش اطلاعات مخاطب هستید!</p>
                        <p>آیا مطمئن هستید؟</p>

                        <div className={styles.modalButtons}>
                            <button
                                className={styles.cancelButton}
                                onClick={() => setShowEditModal(false)}
                            >
                                انصراف
                            </button>

                            <button
                                className={styles.editButton}
                                onClick={confirmEditHandler}
                            >
                                ویرایش
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showAddModal && (
                <div className={styles.modalBox}>
                    <div className={styles.modal}>
                        <p>شما در حال افزودن مخاطب جدید هستید!</p>
                        <p>آیا مطمئن هستید؟</p>

                        <div className={styles.modalButtons}>
                            <button
                                className={styles.cancelButton}
                                onClick={cancelAddModalHandler}
                            >
                                انصراف
                            </button>

                            <button
                                className={styles.editButton}
                                onClick={confirmAddHandler}
                            >
                                افزودن
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
        </HeaderContext.Provider>
    )
}

else if (remove) {
    return (
        <HeaderContext.Provider value={{ addHandler,serchHandler,searchContacts,closeDeleteModeHandler }}>
        <RemoveContact/>
        </HeaderContext.Provider>
    )
}

return (
    <HeaderContext.Provider value={{ removeHandler,searchContacts ,editHandler}}>
    <>
        {deleteMessage && (
            <div className={styles.message}>
                {deleteMessage}
            </div>
        )}

        {showSingleDeleteModal && (
            <div className={styles.modalBox}>
                <div className={styles.modal}>
                    <p>شما در حال حذف یکی از مخاطبین هستید!</p>
                    <p>آیا مطمئن هستید؟</p>

                    <div className={styles.modalButtons}>
                        <button
                            className={styles.cancelButton}
                            onClick={cancelSingleDeleteHandler}
                        >
                            انصراف
                        </button>

                        <button
                            className={styles.deleteButton}
                            onClick={confirmSingleDeleteHandler}
                        >
                            حذف
                        </button>
                    </div>
                </div>
            </div>
        )}

        <div className={styles.headers}>
            <label htmlFor="serch">جستجو در مخاطبین : </label>

            <input
                type="text"
                id="serch"
                onChange={serchHandler}
                value={search}
            />

            <span
                onClick={deleteAllHandler}
                title="انتخاب چند مخاطب برای حذف"
            >
                ✔️
            </span>

            <span
                onClick={addHandler}
                title="افزودن مخاطب"
            >
                ➕
            </span>
        </div>

        <ContactList/>
    </>
    </HeaderContext.Provider>
)

}

export default Header
