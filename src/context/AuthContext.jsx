import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState({
        name: 'Anshika gupta',
        role: 'admin',
        email: 'anshikagupta@gmail.com',
        avatar: 'https://static.vecteezy.com/system/resources/thumbnails/057/289/111/small/smiling-anime-girl-amidst-cherry-blossoms-in-warm-golden-sunlight-free-photo.jpg',
        location: 'Sohna, Haryana'
    });

    const switchRole = (role) => {
        setCurrentUser(prev => ({ ...prev, role }));
    };

    const isAdmin = currentUser.role === 'admin';

    return (
        <AuthContext.Provider value={{ currentUser, switchRole, isAdmin }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);