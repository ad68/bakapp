
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
type UserInfo = {
    username: string
    fullName: string
    displayName: string
    profilePictureFileId: number
    profilePictureFileCode: string
    picture: string,
    latitude: string,
    longitude: string
}
type GeneralInfo = {
    countFixExtraInfoLogs: string
    countLocateResultLogs: string
    countLocateSubjectItemLogs: string
    countSpiltSubjectItemLogs: number
    countSubjectFileLogs: string
    countUserAuthLogs: string,
}
type AuthState = {
    isAuthenticated: boolean;
    token: string | null;
    userInfo: UserInfo | undefined;
    generalInfo: GeneralInfo | undefined,
    setUserInfo: (userInfo: UserInfo) => void;
    setToken: (token: string) => void;
    setGeneralInfo: (generalInfo: GeneralInfo) => void;
    login: (token: string) => void;
    logout: () => void;
};

export const useAuthStore = create<AuthState>()(
    devtools(
        persist(
            (set) => ({
                isAuthenticated: false,
                token: null,
                userInfo: undefined,
                setUserInfo: (userInfo) => set({ userInfo: userInfo }, false, 'auth/userInfo'),
                generalInfo: undefined,
                setGeneralInfo: (generalInfo) => set({ generalInfo: generalInfo }, false, 'auth/generalInfo'),
                setToken: (token) => set({ isAuthenticated: true, token: token }, false, 'auth/setToken'),
                login: (token) => set({ isAuthenticated: true, token: token, }, false, 'auth/login'),
                logout: () => set({ isAuthenticated: false, token: null, userInfo: undefined }, false, 'auth/logout'),
            }),
            {
                name: 'auth-storage',
            }
        ),
        {
            name: 'auth-store',
        }
    )
);
