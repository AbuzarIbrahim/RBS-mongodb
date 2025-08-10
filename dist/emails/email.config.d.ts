export declare enum EmailTemplateId {
    CONTACT_FORM_USER = "contact_form_user",
    CONTACT_FORM_ADMIN = "contact_form_admin",
    TUTOR_VERIFICATION = "tutor_verification",
    PASSWORD_RESET = "password_reset",
    USER_VERIFICATION = "user_verification",
    VERIFICATION_SUCCESS = "verification_success",
    TUTOR_WELCOME_GREETING = "tutor_welcome_greeting"
}
export declare const emailConfig: {
    company: {
        name: string;
        tagline: string;
        logo: {
            url: string;
            width: number;
            height: number;
            alt: string;
        };
        website: string;
    };
    contact: {
        email: string;
        phone: string;
        address: string;
    };
    social: {
        facebook: {
            url: string;
            label: string;
        };
        instagram: {
            url: string;
            label: string;
        };
        twitter: {
            url: string;
            label: string;
        };
    };
    admin: {
        dashboard: {
            url: string;
            contactForms: string;
        };
    };
    colors: {
        primary: string;
        text: {
            primary: string;
            secondary: string;
            link: string;
        };
        background: {
            light: string;
            white: string;
        };
        border: string;
    };
};
