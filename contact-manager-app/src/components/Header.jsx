import SearchContacts from "./contacts/SearchContacts";
import CategoryContacts from "./Contacts/CategoryContacts";
import { Link } from "react-router-dom";
const Header = () => {
    return (
        <>
            <div className="bg-white rounded shadow-sm border p-4 mb-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h1 className="h2 fw-bold text-dark mb-0">مدیریت مخاطبین</h1>
                    <Link to={"/contacts/add"} className="btn btn-dark d-flex align-items-center gap-2">
                        <span className="fs-4">+</span>
                        افزودن مخاطب
                    </Link>
                </div>
                <SearchContacts />
                <CategoryContacts />
            </div>

        </>
    )
}
export default Header;