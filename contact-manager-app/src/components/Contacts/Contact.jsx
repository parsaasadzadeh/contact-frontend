import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Contact = ({ contact, deleteContact }) => {
    const navigate = useNavigate();
    return (
        <div className="col-md-6 col-lg-4 mb-4">
            <div className="card contact-card h-100 fade-in">
                <div className="card-body">
                    <div className="d-flex align-items-start justify-content-between mb-3">
                        <div className="d-flex align-items-center gap-3">
                            <div className="avatar-circle d-flex align-items-center justify-content-center fs-4">
                                {contact.photo ? (
                                    <img
                                        src={contact.photo}
                                        alt={contact.fullname}
                                        style={{
                                            width: "40px",
                                            height: "40px",
                                            borderRadius: "50%",
                                            objectFit: "cover",
                                        }}
                                    />
                                ) : (
                                    "👤"
                                )}
                            </div>
                            <div>
                                <h5 className="card-title fw-semibold mb-1">{contact.fullname}</h5>
                                {contact.groupName && (
                                    <span className="badge bg-light text-dark">{contact.groupName}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mb-3">
                        {contact.phone && (
                            <div className="d-flex align-items-center gap-2 text-muted mb-1">
                                <i className="bi bi-telephone"></i>
                                <span>{contact.phone}</span>
                            </div>
                        )}
                        {contact.email && (
                            <div className="d-flex align-items-center gap-2 text-muted">
                                <i className="bi bi-envelope"></i>
                                <span>{contact.email}</span>
                            </div>
                        )}
                    </div>

                    <div className="d-flex justify-content-end gap-1">
                        <button
                            className="icon-btn edit text-success"
                            title="ویرایش"
                            onClick={() => navigate(`/contacts/edit/${contact.id}`)}
                        >
                            <i className="bi bi-pencil"></i>
                        </button>

                        <Link
                            to={`/contacts/${contact.id}`}
                            className="icon-btn view text-primary"
                            title="مشاهده"
                        >
                            <i className="bi bi-eye"></i>
                        </Link>

                        <button
                            className="icon-btn delete text-danger"
                            title="حذف"
                            onClick={() => deleteContact(contact.id, contact.fullname)}
                        >
                            <i className="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
