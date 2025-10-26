/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api/axios';

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        api.get('/auth/me').then(({ data }) => { setUser(data); }).catch(() => { }).finally(() => setReady(true));
    }, []);

    const loginWithPassword = async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password });
        setUser(data.user);
        return data;
    };

    const requestOtp = async (email) => {
        return (await api.post('/auth/request-otp', { email })).data;
    };
    const verifyOtp = async (email, otp) => {
        const { data } = await api.post('/auth/verify-otp', { email, otp });
        setUser(data.user);
        return data; // includes needsProfile
    };
    const setName = async (firstName, lastName) => {
        const { data } = await api.patch('/auth/set-name', { firstName, lastName });
        setUser(data.user);
        return data;
    };
    const register = async (payload) => {
        const { data } = await api.post('/auth/register', payload);
        setUser(data.user);
        return data;
    };
    const logout = async () => {
        await api.post('/auth/logout');
        setUser(null);
    };

    return (
        <AuthCtx.Provider value={{ user, ready, loginWithPassword, requestOtp, verifyOtp, setName, register, logout }}>
            {children}
        </AuthCtx.Provider>
    );
}
