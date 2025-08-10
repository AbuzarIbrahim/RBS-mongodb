import * as React from 'react';
import { emailConfig } from '../email.config';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

interface PasswordResetData {
  name: string;
  resetUrl: string;
  resetUrlLocal: string;
}

export const PasswordResetEmail = ({ data }: { data: PasswordResetData }) => {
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
          Password Reset Request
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
          We received a request to reset your password for your{' '}
          {emailConfig.company.name} account. Click the button below to reset
          your password. This link is valid for 1 hour.
        </p>

        <div style={{ textAlign: 'center', margin: '30px 0' }}>
          <a
            href={data.resetUrl}
            style={{
              background: emailConfig.colors.primary,
              color: emailConfig.colors.background.light,
              padding: '12px 24px',
              borderRadius: '4px',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            Reset Password
          </a>
          <a
            href={data.resetUrlLocal}
            style={{
              background: emailConfig.colors.primary,
              color: emailConfig.colors.background.light,
              padding: '12px 24px',
              borderRadius: '4px',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            Reset Password
          </a>
        </div>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          If you did not request a password reset, please ignore this email or
          contact support if you have concerns about your account security.
        </p>
      </div>

      <Footer />
    </div>
  );
};
