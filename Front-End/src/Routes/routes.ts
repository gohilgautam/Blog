import { createBrowserRouter } from "react-router";
import App from "../App";
import Login from "../Pages/auth/LoginPage";
import SignUp from "../Pages/auth/RegisterPage";
import ForgotPassword from "../Pages/auth/ForgotPasswordPage";
import OTPverify from "../Pages/auth/OTPverifyPage";
import Homepage from "../Pages/Home/HomePage";
import ChangePassword from "../Pages/auth/ChangePasswordPage";
import AddBlogPage from "../Pages/Blog/AddBlogPage";
import BlogDetailPage from "../Pages/Blog/BlogDetailPage";

export const route = {
    login: '/login',
    register: '/register',
    forgotPassword: '/forgot-password',
    otpVerify: '/otp-verify',
    changePassword: '/change-password',
    home : '/home',
    addBlog : "/addblog",
    blogDetail : "/blog-detail"
}


export const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                index: true,
                Component: Login
            },
            {
                path: route.login,
                Component: Login
            },
            {
                path: route.register,
                Component: SignUp
            },
            {
                path: route.forgotPassword,
                Component: ForgotPassword
            },
            {
                path: route.otpVerify,
                Component: OTPverify
            },
            {
                path: route.changePassword,
                Component: ChangePassword
            },
            {
                path: route.home,
                Component: Homepage
            },
            {
                path: route.addBlog,
                Component: AddBlogPage
            },
            {
                path: route.blogDetail,
                Component: BlogDetailPage,
            }
        ]
    },
]);
