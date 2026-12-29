import { useContext } from "react";
import { LoadingContext } from "../../app/providers/loading.provider";


const Loading: React.FC = () => {
    const { isLoading, fullscreen } = useContext(LoadingContext);
    if (isLoading) {
        return (
            <div className={`fixed w-full h-full flex justify-center items-center h-screen ${fullscreen ? 'fixed inset-0 z-50 bg-brand-700/25' : ''}`}>
                <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-brand-700"></div>
            </div>
        );
    }
};

export default Loading;