import { useFetch } from "@hooks/useFetch";
import profileUserApi from "@apis/user/profileUserApi";
import { useAuth } from "@contexts/AuthContext";
import { useMemo } from "react";

const EMPTY_PROFILE = {};
 
export const useProfileUser = () => {
    const { user, isAuthenticated } = useAuth();

    const fetcher = useMemo(() => {
        return () => {
            if (isAuthenticated) {
                return profileUserApi.getProfileUser();
            }
            return Promise.resolve(EMPTY_PROFILE); 
        }
    }, [isAuthenticated]);

    const { data, loading, error, refetch } = useFetch(fetcher, [isAuthenticated]);

    return {
        profile: data || EMPTY_PROFILE, 
        loading,
        error,
        refetch,
    };
};