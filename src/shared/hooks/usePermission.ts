import {useLocation, useNavigate} from "react-router-dom";

type accessConfigType = {
    user: string[];
    admin: string[];
}

const accessConfig: accessConfigType = {
    user: ['/user', '/', '/login', '/user/me'],
    admin: ['/admin', '/user', '/', '/login']
}

export const usePermission = () => {
    const permission = localStorage.getItem('user_permission') as keyof accessConfigType
    const navigate = useNavigate();
    const location = useLocation()

    const permissionNavigate = (path: string, perm: keyof accessConfigType) => {
        if (path && accessConfig[perm ?? permission].includes(path))
            navigate(path)
    }

    console.log("!!!!", permission)

    const checkPermission = () => permission && accessConfig[permission].includes(location.pathname)

    return {
        permissionNavigate,
        checkPermission
    }


}
