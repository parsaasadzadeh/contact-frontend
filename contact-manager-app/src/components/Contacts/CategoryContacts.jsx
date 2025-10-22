import { useContext, useState } from "react";
import { ContactContext } from "../../context/ContactContext";

const CategoryContacts = () => {
  const { contacts, setFilteredContacts, groups } = useContext(ContactContext);
  const [activeCategory, setActiveCategory] = useState("همه");

  const handleCategoryClick = (group) => {
    setActiveCategory(group.id || "همه");

    if (group.id === "all") {
      setFilteredContacts(contacts);
    } else {
      const filtered = contacts.filter(
        (contact) => contact.groupId === group.id
      );
      setFilteredContacts(filtered);
    }
  };


  const allGroups = [{ id: "all", name: "همه" }, ...groups];

  return (
    <div className="d-flex flex-wrap gap-2 mb-3">
      {allGroups.map((group) => (
        <button
          key={group.id}
          className={`btn btn-outline-secondary category-btn rounded-pill ${activeCategory === group.id ? "active" : ""
            }`}
          onClick={() => handleCategoryClick(group)}
        >
          {group.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryContacts;
