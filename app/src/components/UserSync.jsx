import { useEffect, useState } from 'react';
import { useAuth, useUser } from '@clerk/clerk-react';
import { syncUser } from '../api';

const UserSync = ({ children }) => {
    const { isSignedIn } = useUser();
    const { getToken } = useAuth();
    const [isSynced, setIsSynced] = useState(false);

    useEffect(() => {
        const performSync = async () => {
            if (isSignedIn && !isSynced) {
                try {
                    await syncUser(getToken);
                    setIsSynced(true); // Mark as synced for this session
                } catch (error) {
                    console.error("User sync failed:", error);
                }
            }
        };
        performSync();
    }, [isSignedIn, isSynced, getToken]);

    return <>{children}</>;
};

export default UserSync;