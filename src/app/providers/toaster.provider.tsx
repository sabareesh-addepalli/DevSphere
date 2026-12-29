import { createContext, useState } from 'react';
interface ToasterContextType {
    toast: { title: string, message: string, type: 'success' | 'error' | 'info' } | null;
    showToast: (title: string, message: string, type?: 'success' | 'error' | 'info') => void;
    dismissToast: () => void;
}
export const ToasterContext = createContext<ToasterContextType>({
    toast: null,
    showToast: () => { },
    dismissToast: () => { }
});


export const ToasterProvider = ({ children }: { children: React.ReactNode }) => {
    const [toast, setToast] = useState<ToasterContextType['toast']>(null);

    const showToast = (title: string, message: string, type: 'success' | 'error' | 'info' = 'info') => {
        setToast({ title, message, type });
    };

    const dismissToast = () => setToast(null);

    return (
        <ToasterContext.Provider value={{ toast, showToast, dismissToast }}>
            {children}
        </ToasterContext.Provider>
    );
}
