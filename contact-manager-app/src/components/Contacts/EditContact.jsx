import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ContactContext } from "../../context/ContactContext";
import { getContact, updateContact } from "../../services/ContactServices";
import Swal from "sweetalert2";


const EditContact = () => {
    const { contactId } = useParams();
    const navigate = useNavigate();

    const { groups, setLoading, loading, setContacts, setFilteredContacts } = useContext(ContactContext);


    const [contact, setContact] = useState({
        fullname: "",
        email: "",
        phone: "",
        groupId: "",
        photo: "",
    });

    const [photoPreview, setPhotoPreview] = useState("");


    useEffect(() => {
        const fetchContact = async () => {
            try {
                setLoading(true);
                const { data } = await getContact(contactId);
                setContact(data);
                setPhotoPreview(data.photo || "");
                setLoading(false);
            } catch (err) {
                console.log("Error loading contact:", err.message);
                setLoading(false);
            }
        };

        fetchContact();
    }, [contactId, setLoading]);


    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            setLoading(true);
            const { data } = await updateContact(contactId, contact);


            setContacts((prev) => prev.map((c) => (c.id === data.id ? data : c)));
            setFilteredContacts((prev) => prev.map((c) => (c.id === data.id ? data : c)));

            setLoading(false);


            Swal.fire({
                title: "موفق ✅",
                text: "تغییرات با موفقیت ذخیره شد!",
                icon: "success",
                timer: 2000,
                showConfirmButton: false,
            });


            setTimeout(() => navigate("/contacts"), 2000);

        } catch (err) {
            console.log(err.message);
            setLoading(false);


            Swal.fire({
                title: "خطا ❌",
                text: "مشکلی در ذخیره تغییرات پیش آمد.",
                icon: "error",
            });
        }
    };



    const handleChange = (event) => {
        const { name, value } = event.target;
        setContact((prev) => ({ ...prev, [name]: value }));
    };


    return (
        <div className="container py-4">
            <h2 className="mb-4">ویرایش مخاطب</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">نام و نام خانوادگی</label>
                    <input
                        type="text"
                        name="fullname"
                        className="form-control"
                        value={contact.fullname || ""}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">ایمیل</label>
                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={contact.email || ""}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">شماره تلفن</label>
                    <input
                        type="text"
                        name="phone"
                        className="form-control"
                        value={contact.phone || ""}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">گروه</label>
                    <select
                        name="groupId"
                        className="form-select"
                        value={contact.groupId || ""}
                        onChange={handleChange}
                    >
                        <option value="">انتخاب گروه</option>
                        {groups.map((g) => (
                            <option key={g.id} value={g.id}>
                                {g.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label">لینک عکس اینترنتی</label>
                    <input
                        type="text"
                        name="photo"
                        className="form-control"
                        placeholder="https://example.com/photo.jpg"
                        value={contact.photo || ""}
                        onChange={(e) => {
                            handleChange(e);
                            setPhotoPreview(e.target.value);
                        }}
                    />
                </div>

                {photoPreview && (
                    <div className="mb-3">
                        <img
                            src={photoPreview}
                            alt="پیش‌نمایش عکس"
                            style={{
                                width: "150px",
                                height: "150px",
                                objectFit: "cover",
                                borderRadius: "8px",
                            }}
                        />
                    </div>
                )}

                <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "در حال ذخیره..." : "ذخیره تغییرات"}
                </button>
                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/contacts")}
                >
                    انصراف
                </button>
            </form>
        </div>
    );
};

export default EditContact;
