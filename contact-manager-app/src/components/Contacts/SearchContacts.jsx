import { useContext } from "react";
import { ContactContext } from "../../context/ContactContext";

const SearchContacts = () => {
  const { contactQuery, contactSearch } = useContext(ContactContext);

  return (
    <div className="position-relative mb-3">
      <input
        type="text"
        placeholder="جستجو در مخاطبین..."
        className="form-control search-input pe-5"
        value={contactQuery.text || ""}
        onChange={contactSearch}
      />
      <div className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
        <i className="bi bi-search"></i>
      </div>
    </div>
  );
};

export default SearchContacts;
