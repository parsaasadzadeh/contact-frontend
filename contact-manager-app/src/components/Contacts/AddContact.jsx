import { useContext, useState } from "react";
import { ContactContext } from "../../context/ContactContext";

const AddContact = () => {
  const {
    contact,
    onContactChange,
    createContact,
    groups,
    loading,
    setContact
  } = useContext(ContactContext);

  const [photoPreview, setPhotoPreview] = useState(contact.photo || "");


  const handlePhotoURLChange = (event) => {
    const url = event.target.value;
    setContact({ ...contact, photo: url });
    setPhotoPreview(url);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">اضافه کردن مخاطب جدید</h2>

      <form onSubmit={createContact}>
        <div className="mb-3">
          <label className="form-label">نام و نام خانوادگی</label>
          <input
            type="text"
            name="fullname"
            className="form-control"
            value={contact.fullname || ""}
            onChange={onContactChange}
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
            onChange={onContactChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">شماره تلفن</label>
          <input
            type="text"
            name="phone"
            className="form-control"
            value={contact.phone || ""}
            onChange={onContactChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">گروه</label>
          <select
            name="groupId"
            className="form-select"
            value={contact.groupId || ""}
            onChange={onContactChange}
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
            className="form-control"
            placeholder="https://example.com/photo.jpg"
            value={contact.photo || ""}
            onChange={handlePhotoURLChange}
          />

        </div>


        {photoPreview && (
          <div className="mb-3">
            <img
              src={photoPreview}
              alt="پیش‌نمایش عکس"
              style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "8px" }}
            />
          </div>
        )}

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "در حال ذخیره..." : "ثبت مخاطب"}
        </button>
      </form>
    </div>
  );
};

export default AddContact;
