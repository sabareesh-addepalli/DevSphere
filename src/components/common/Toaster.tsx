import { useContext } from "react";
import { ToasterContext } from "../../app/providers/toaster.provider";

const Toaster = () => {
    const toaster = useContext(ToasterContext);

    if (!toaster) {
        throw new Error("Toaster must be rendered inside a ToasterProvider");
    }

    const { toast, dismissToast } = toaster;
    if (!toast) return null;

    const { title, message, type } = toast;
    const backgroundColor = type === "success" ? "bg-green-600" : type === "error" ? "bg-red-600" : "bg-blue-600";

    return (
        <div className={`toaster-container min-w-1/4 fixed top-10 right-10 p-6 rounded shadow-lg text-white ${backgroundColor}`} role={type === "error" ? "alert" : "status"}>
            <button type="button" onClick={dismissToast} aria-label="Dismiss notification" className="absolute top-5 right-5">
                X
            </button>
            <h3 className="text-xl">{title}</h3>
            <p className="text-md">{message}</p>
        </div>
    );
};

export default Toaster;