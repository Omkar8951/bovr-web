let logoutFunction: (() => Promise<void>) | null = null;

export const setLogoutFunction = (fn: () => Promise<void>) => {
    logoutFunction = fn;
};

export const logoutUser = async () => {
    if (logoutFunction) {
        await logoutFunction();
    }
};