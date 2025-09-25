import { useNavigate } from "react-router";
import "../Styles/Home.css";

export default function Home() {
    const navigate = useNavigate();
    return (
        <div className="home">
            <h1>Hello This is the Store of where the coolest people Shop </h1>;<p>Click on Store to Check out some cool Items</p>
            <button
                id="store"
                onClick={() => {
                    navigate("/shop");
                }}
            >
                Store
            </button>
        </div>
    );
}
