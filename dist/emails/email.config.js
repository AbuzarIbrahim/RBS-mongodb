"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailConfig = exports.EmailTemplateId = void 0;
var EmailTemplateId;
(function (EmailTemplateId) {
    EmailTemplateId["CONTACT_FORM_USER"] = "contact_form_user";
    EmailTemplateId["CONTACT_FORM_ADMIN"] = "contact_form_admin";
    EmailTemplateId["TUTOR_VERIFICATION"] = "tutor_verification";
    EmailTemplateId["PASSWORD_RESET"] = "password_reset";
    EmailTemplateId["USER_VERIFICATION"] = "user_verification";
    EmailTemplateId["VERIFICATION_SUCCESS"] = "verification_success";
    EmailTemplateId["TUTOR_WELCOME_GREETING"] = "tutor_welcome_greeting";
})(EmailTemplateId || (exports.EmailTemplateId = EmailTemplateId = {}));
exports.emailConfig = {
    company: {
        name: 'Friends Campus',
        tagline: 'Your Trusted Education Partner',
        logo: {
            url: 'https://www.friendscampus.com/wp-content/uploads/2020/06/fc-logo.jpg',
            width: 150,
            height: 40,
            alt: 'Friends Campus Logo',
        },
        website: 'https://friends-campus.com',
    },
    contact: {
        email: 'info@friends-campus.com',
        phone: '+91 123 456 7890',
        address: 'Mumbai, India',
    },
    social: {
        facebook: {
            url: 'https://facebook.com/friendscampus',
            label: 'Facebook',
        },
        instagram: {
            url: 'https://instagram.com/friendscampus',
            label: 'Instagram',
        },
        twitter: {
            url: 'https://twitter.com/friendscampus',
            label: 'Twitter',
        },
    },
    admin: {
        dashboard: {
            url: 'https://admin.friends-campus.com',
            contactForms: 'https://admin.friends-campus.com/contact-forms',
        },
    },
    colors: {
        primary: 'rgb(255, 204, 0)',
        text: {
            primary: 'rgb(255, 204, 0)',
            secondary: 'rgb(7, 7, 7)',
            link: 'rgb(0, 255, 0)',
        },
        background: {
            light: '#1a1a2e',
            white: '#ffffff',
        },
        border: '#333',
    },
};
//# sourceMappingURL=email.config.js.map