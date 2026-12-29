import { createContext, useState, type ReactNode } from 'react';

interface loadingContextInteface {
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
    setFullscreen: (fullscreen: boolean) => void;
    fullscreen?: boolean;
}

export const LoadingContext = createContext<loadingContextInteface>({
    isLoading: true,
    fullscreen: true,
    setIsLoading: () => { },
    setFullscreen: () => { },
});


export const LoadingProvider = ({ children }: { children: ReactNode }) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [fullscreen, setFullscreen] = useState<boolean>(true);

    return (
        <LoadingContext.Provider value={{ isLoading, setIsLoading, fullscreen, setFullscreen }}>
            {children}
        </LoadingContext.Provider>
    );
};
