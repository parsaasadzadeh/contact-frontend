import { useState, useEffect } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { getAllContacts, getAllGroups, createContact, deleteContact } from "./services/ContactServices";
import { ContactContext } from "./context/ContactContext";
import { Header, Contacts, AddContact, EditContact, ViewContact, Spinner } from "./components";
import Swal from "sweetalert2";
const App = () => {
  const [loading, setLoading] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [groups, setGroups] = useState([]);
  const [contact, setContact] = useState({
    fullname: "",
    email: "",
    phone: "",
    groupId: "",
    photo: "",
  });
  const [contactQuery, setContactQuery] = useState({ text: "" });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data: contactsData } = await getAllContacts();
        const { data: groupsData } = await getAllGroups();

        setContacts(contactsData);
        setFilteredContacts(contactsData);
        setGroups(groupsData);
        setLoading(false);
      } catch (err) {
        console.log(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  const createContactForm = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      const { status, data } = await createContact(contact);

      if (status === 201) {
        const allContacts = [...contacts, data];
        setContacts(allContacts);
        setFilteredContacts(allContacts);
        setContact({
          fullname: "",
          email: "",
          phone: "",
          groupId: "",
          photo: "",
        });
        setLoading(false);
        navigate("/contacts");
      }
    } catch (err) {
      console.log(err.message);
      setLoading(false);
    }
  };


  const onContactChange = (event) => {
    const { name, value } = event.target;
    setContact(prev => ({ ...prev, [name]: value }));
  };



  const confirmDelete = (contactId, contactFullname) => {
    Swal.fire({
      title: `آیا مطمئن هستید؟`,
      text: `مخاطب ${contactFullname} حذف خواهد شد!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "بله، حذف کن",
      cancelButtonText: "لغو",
    }).then((result) => {
      if (result.isConfirmed) {
        removeContact(contactId);
        Swal.fire({
          title: "حذف شد!",
          text: `${contactFullname} با موفقیت حذف شد.`,
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    });
  };


  const removeContact = async (contactId) => {
    const allContacts = [...contacts];
    try {
      const updatedContacts = contacts.filter(c => c.id !== contactId);
      setContacts(updatedContacts);
      setFilteredContacts(updatedContacts);

      const { status } = await deleteContact(contactId);
      if (status !== 200) {
        setContacts(allContacts);
        setFilteredContacts(allContacts);
      }
    } catch (err) {
      console.log(err.message);
      setContacts(allContacts);
      setFilteredContacts(allContacts);
    }
  };


  const contactSearch = (event) => {
    const text = event.target.value;
    setContactQuery({ text });
    const allContacts = contacts.filter(contact =>
      contact.fullname.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredContacts(allContacts);
  };

  return (
    <ContactContext.Provider
      value={{
        loading,
        setLoading,
        contact,
        setContact,
        contacts,
        setContacts,
        filteredContacts,
        setFilteredContacts,
        groups,
        contactQuery,
        onContactChange,
        createContact: createContactForm,
        deleteContact: confirmDelete,
        contactSearch,
      }}
    >
      <div className="container-fluid px-4 py-4" style={{ maxWidth: "1200px" }}>
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/contacts" />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/contacts/add" element={<AddContact />} />
          <Route path="/contacts/:contactId" element={<ViewContact />} />
          <Route path="/contacts/edit/:contactId" element={<EditContact />} />
        </Routes>
      </div>
    </ContactContext.Provider>
  );
};

export default App;
