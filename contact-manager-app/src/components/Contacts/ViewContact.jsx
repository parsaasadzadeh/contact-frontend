import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getContact, getGroup } from "../../services/ContactServices";

const ViewContact = () => {
    const { contactId } = useParams();
    const [loading, setLoading] = useState(false);
    const [contact, setContact] = useState({});
    const [group, setGroup] = useState({});

    useEffect(() => {
        const fetchContact = async () => {
            try {
                setLoading(true);
                const { data: contactData } = await getContact(contactId);
                setContact(contactData);

                if (contactData.groupId) {
                    const { data: groupData } = await getGroup(contactData.groupId);
                    setGroup(groupData);
                }

                setLoading(false);
            } catch (err) {
                console.log(err.message);
                setLoading(false);
            }
        };

        fetchContact();
    }, [contactId]);

    if (loading)
        return <div className="text-center py-5">در حال بارگذاری...</div>;

    return (
        <div className="container py-4">
            <h2 className="mb-4">مشاهده مخاطب</h2>

            <div className="card shadow-sm p-4">
                <div className="d-flex flex-column align-items-center text-center">
                    {contact.photo ? (
                        <img
                            src={contact.photo}
                            alt={contact.fullname}
                            className="rounded-circle mb-3"
                            style={{ width: "150px", height: "150px", objectFit: "cover" }}
                        />
                    ) : (
                        <div
                            className="bg-light d-flex align-items-center justify-content-center mb-3"
                            style={{
                                width: "150px",
                                height: "150px",
                                borderRadius: "50%",
                                fontSize: "3rem",
                            }}
                        >
                            👤
                        </div>
                    )}

                    <h4 className="fw-semibold">{contact.fullname}</h4>
                    <p className="text-muted">{group.name || "بدون گروه"}</p>
                </div>

                <hr />

                <div>
                    <p><strong>ایمیل:</strong> {contact.email || "—"}</p>
                    <p><strong>شماره تماس:</strong> {contact.phone || "—"}</p>
                    <p><strong>گروه:</strong> {group.name || "—"}</p>
                </div>

                <div className="d-flex justify-content-between mt-4">
                    <Link to="/contacts" className="btn btn-secondary">
                        بازگشت به لیست
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ViewContact;
