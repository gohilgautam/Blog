module.exports.MSG = {

    // --- Authentication & Authorization ---
    AUTH_SUCCESS_LOGIN: "Welcome back! You’ve successfully logged in.",
    AUTH_ERROR_LOGIN: "Oops! Those login details don’t match our records.",
    AUTH_UNAUTHORIZED: "Please log in to access this feature.",
    AUTH_FORBIDDEN: "You don’t have permission to perform this action.",
    AUTH_LOGOUT_SUCCESS: "You’ve been logged out safely. See you soon!",


    // --- User Management ---
    USER_CREATED: "Your account has been created successfully!",
    USER_EXIST: "An account with these details already exists.",
    USER_UPDATED: "Your profile has been updated successfully.",
    USER_DELETED: "The user account has been permanently deleted.",
    USER_NOT_FOUND: "No user found with the provided information.",
    USERS_SUCCESS: "All users retrieved successfully!",
    USER_SUCCESS: "User details fetched successfully.",


    // --- Registration & OTP Verification ---
    EMAIL_OTP_SENT_REGISTRATION: "We’ve sent a verification code to your email. Please verify to complete registration.",
    EMAIL_OTP_SENT_LOGIN: "A login verification code has been sent to your email.",
    OTP_SEND: "Your verification code has been sent successfully!",
    OTP_NOT_FOUND: "We couldn’t find a valid OTP. It may have expired—please request a new one.",
    OTP_EXPIRED: "This verification code has expired. Please request a new one.",
    VERIFY_OTP: "Great! Your OTP has been verified successfully.",
    INVALID_OTP: "Invalid verification code. Please check your email and try again.",
    MANY_TIME_OTP: "Too many attempts! Please try again after 60 minutes.",

    MOBILE_ALREADY_EXISTS: "This mobile number is already linked to another account.",
    EMAIL_ALREADY_EXISTS: "This email is already registered. Try logging in or resetting your password.",


    // --- Password Management ---
    PASSWORD_NOT_MATCH: "The passwords you entered do not match.",
    PASSWORD_CHANGED: "Success! Your password has been updated. Use your new password next time.",


    // --- Token & Session Management ---
    TOKEN_MISSING: "Authentication token is missing. Please log in again.",
    TOKEN_INVALID: "Your token is invalid or has expired. Please log in again.",


    // --- Blog Management ---
    BLOG_CREATED: "Your blog has been created successfully!",
    BLOG_CREATION_FAILED: "We couldn’t create your blog. Please try again.",
    
    BLOG_UPDATED: "Your blog has been updated successfully!",
    BLOG_UPDATE_FAILED: "We couldn’t update the blog. Please try again.",
    
    BLOG_DELETED: "Blog deleted successfully.",
    BLOG_DELETE_FAILED: "We couldn’t delete the blog. Please try again.",
    
    BLOG_FETCH_SUCCESS: "Blog fetched successfully!",
    BLOGS_FETCH_SUCCESS: "All blogs retrieved successfully.",
    
    BLOG_NOT_FOUND: "We couldn’t find the blog you’re looking for.",
    BLOG_ALREADY_EXISTS: "A blog with this title already exists.",
    
    MSG_REQUIRED: "Comment message is required.",
    COMMENT_ADDED: "Your comment has been added!",
    COMMENT_FAILED: "Couldn’t add your comment. Please try again.",
    COMMENT_DELETED: "Comment removed successfully.",
    
    LIKE_ADDED: "You liked this blog!",
    LIKE_FAILED: "Unable to like this blog. Please try again.",
    LIKE_REMOVED: "Your like has been removed.",
    
    BLOG_UNAUTHORIZED: "You’re not allowed to edit or delete this blog.",
    INVALID_BLOG_ID: "This blog ID is invalid.",
    TAGS_UPDATED: "Tags updated successfully!",
    CATEGORY_UPDATED: "Category updated successfully!",


    // --- General ---
    SERVER_ERROR: "Oops! Something went wrong on our server. Please try again later.",
    BAD_REQUEST: "We couldn't process your request. Please check the information provided.",
    NOT_FOUND: "The resource you're looking for doesn’t exist.",
    ACTION_SUCCESS: "Done! Your action was completed successfully.",
    ACTION_FAILED: "We couldn’t complete this action. Please try again.",
    ACCESS_DENIED: "Access Denied. Contact support if you think this is a mistake."
};
