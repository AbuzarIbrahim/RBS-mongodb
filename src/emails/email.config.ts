export enum EmailTemplateId {
  CONTACT_FORM_USER = 'contact_form_user',
  CONTACT_FORM_ADMIN = 'contact_form_admin',
  TUTOR_VERIFICATION = 'tutor_verification',
  PASSWORD_RESET = 'password_reset',
  USER_VERIFICATION = 'user_verification',
  VERIFICATION_SUCCESS = 'verification_success',
  TUTOR_WELCOME_GREETING = 'tutor_welcome_greeting',
}

export const emailConfig = {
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
    primary: 'rgb(255, 204, 0)', // Yellow (matching the accent color)
    text: {
      primary: 'rgb(255, 204, 0)', // Yellow for headings and important text
      secondary: 'rgb(7, 7, 7)', // Light gray for supporting text
      link: 'rgb(0, 255, 0)', // Green (matching the "Online Classes" text)
    },
    background: {
      light: '#1a1a2e', // Dark navy blue background
      white: '#ffffff', // Keep white for contrast where needed
    },
    border: '#333', // Dark border to match the theme
  },
};
