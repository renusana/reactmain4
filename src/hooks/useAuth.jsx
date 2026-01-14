// Custom hook (use authentication)

export const useAuth = () => {
    const user = localStorage.getItem("user");
    return !!user;
};
