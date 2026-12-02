import { useNavigate } from "react-router-dom";

const AdminBtn = () => {
    const navigate = useNavigate();
    return <>
        <button
            onClick={() => navigate("/login")}
            style={{ position: "fixed", bottom: "10px", right: "10px" }}
        >
            Admin
        </button>
    </>
}
export default AdminBtn;