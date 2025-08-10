// import * as React from 'react';
// import { EmailTemplateId } from './email.config';
// import { UserContactFormSubmitted } from './contact-form/UserContactFormSubmitted';
// import { AdminContactFormNotification } from './contact-form/AdminContactFormNotification';
// import { TutorVerificationEmail } from './tutor/TutorVerification';
// import { PasswordResetEmail } from './user/PasswordReset';
// import { UserVerificationEmail } from './user/UserVerification';
// import { VerificationSuccessEmail } from './user/VerificationSuccess';

// interface TemplateProps {
//   templateId: EmailTemplateId;
//   data: any;
// }

// export const getEmailTemplate = ({ templateId, data }: TemplateProps) => {
//   switch (templateId) {
//     case EmailTemplateId.CONTACT_FORM_USER:
//       return React.createElement(UserContactFormSubmitted, { data });
//     case EmailTemplateId.CONTACT_FORM_ADMIN:
//       return React.createElement(AdminContactFormNotification, { data });
//     case EmailTemplateId.TUTOR_VERIFICATION:
//       return React.createElement(TutorVerificationEmail, { data });
//     case EmailTemplateId.PASSWORD_RESET:
//       return React.createElement(PasswordResetEmail, { data });
//     case EmailTemplateId.USER_VERIFICATION:
//       return React.createElement(UserVerificationEmail, { data });
//     case EmailTemplateId.VERIFICATION_SUCCESS:
//       return React.createElement(VerificationSuccessEmail, { data });
//     default:
//       throw new Error(`Email template not found for ID: ${templateId}`);
//   }
// };
