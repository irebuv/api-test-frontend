import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Theme } from "@radix-ui/themes";
import React, { createContext, useContext, useEffect } from "react";


type ThemeMode = "light" | "dark";

type ThemeContextValue = {
    theme: ThemeMode;
    toggleTheme: () => void;
    setTheme: (t: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function AppThemeProvider({children}: {children: React.ReactNode}){
    const [theme, setTheme] = useLocalStorage<ThemeMode>("theme", "light");

    useEffect(() => {
        const root = document.documentElement;
        if (theme === "dark"){
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
    }, [theme]);

    const value: ThemeContextValue = {
        theme,
        toggleTheme: () => setTheme(theme === "light" ? "dark" : "light"),
        setTheme,
    };

    return (
        <ThemeContext.Provider value={value}>
            <Theme appearance={theme === "dark" ? "dark" : "light"}>
                {children}
            </Theme>
        </ThemeContext.Provider>
    );
}

export function useAppTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useAppTheme must be used within AppThemeProvider");
    return ctx;
}