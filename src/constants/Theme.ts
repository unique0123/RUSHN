export type Theme = {
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        border: string;
        text: string;
        
    },
    tabView: {
        activeIcon: string;
        inactiveIcon: string;
    }
};

export const lightTheme: Theme = {
    colors: {
        primary: "#F5F5F5",
        secondary: "",
        accent: "#",
        background: "#F8F9FB",
        border: "#333337",
        text: "#0D0D12",
    },
    tabView: {
        activeIcon: "#159954",
        inactiveIcon: "#A4ABB8"
    }
};

export const darkTheme: Theme = {
    colors: {
        primary: "",
        secondary: "",
        accent: "",
        background: "",
        border: "",
        text: "",
    },
    tabView: {
        activeIcon: "#159954",
        inactiveIcon: "#A4ABB8"
    }
}

