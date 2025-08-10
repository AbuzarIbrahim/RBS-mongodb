import * as React from 'react';
import { emailConfig } from '../email.config';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

interface UserVerificationData {
  name: string;
  verificationUrl: string;
}

export const UserVerificationEmail = ({
  data,
}: {
  data: UserVerificationData;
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
          Verify Your Email Address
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
          Welcome to {emailConfig.company.name}! To complete your registration
          and activate your account, please verify your email address by
          clicking the button below.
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
            Verify Email
          </a>
        </div>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          This verification link will expire in 24 hours. If you did not create
          an account with {emailConfig.company.name}, please ignore this email.
        </p>
      </div>

      <Footer />
    </div>
  );
};
