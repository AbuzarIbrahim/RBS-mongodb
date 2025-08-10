import * as React from 'react';
import { emailConfig } from '../email.config';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

interface TutorVerificationdata {
  name: string;
  verificationUrl: string;
}

export const TutorVerificationEmail = ({
  data,
}: {
  data: TutorVerificationdata;
}) => {
  return (
    <div
      style={{
        background: emailConfig.colors.background.light,
        padding: '20px',
      }}
    >
      <Header />

      <div
        style={{
          background: emailConfig.colors.background.white,
          padding: '20px',
          borderRadius: '8px',
          margin: '20px 0',
        }}
      >
        <h1
          style={{
            color: emailConfig.colors.text.primary,
            marginBottom: '20px',
          }}
        >
          Welcome to {emailConfig.company.name}!
        </h1>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          Hi {data.name},
        </p>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          Thank you for registering as a tutor on our platform. To complete your
          registration and start your journey with us, please verify your email
          address.
        </p>

        <div style={{ textAlign: 'center', margin: '30px 0' }}>
          <a
            href={data.verificationUrl}
            style={{
              background: emailConfig.colors.primary,
              color: emailConfig.colors.background.light,
              padding: '12px 24px',
              borderRadius: '4px',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            Verify Email Address
          </a>
        </div>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          If you did not create an account with us, please ignore this email.
        </p>
      </div>

      <Footer />
    </div>
  );
};
