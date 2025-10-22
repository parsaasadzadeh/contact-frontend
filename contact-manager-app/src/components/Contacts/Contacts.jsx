import { useContext } from "react";
import { ContactContext } from "../../context/ContactContext";
import Contact from "./Contact";
import Spinner from "../Spinner";

const Contacts = () => {
  const { loading, filteredContacts, deleteContact } = useContext(ContactContext);

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <section>
          {filteredContacts.length > 0 ? (
            <div className="row g-4">
              {filteredContacts.map((c) => (
                <Contact
                  key={c.id}
                  deleteContact={() => deleteContact(c.id, c.fullname)}
                  contact={c}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <div className="text-muted" style={{ fontSize: "4rem" }}>📱</div>
              <h3 className="h4 fw-semibold text-muted mb-2">هیچ مخاطبی یافت نشد</h3>
              <p className="text-muted">مخاطب جدید اضافه کنید یا جستجوی خود را تغییر دهید</p>
            </div>
          )}
        </section>
      )}
    </>
  );
};

export default Contacts;
