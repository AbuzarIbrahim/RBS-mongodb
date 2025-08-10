import * as React from 'react';
import { emailConfig } from '../email.config';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

interface VerificationSuccessData {
  name: string;
  loginUrl: string;
}

export const VerificationSuccessEmail = ({
  data,
}: {
  data: VerificationSuccessData;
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
          Email Verification Successful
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
          Your email has been successfully verified! Your
          {emailConfig.company.name} account is now fully activated and ready to
          use.
        </p>

        <div style={{ textAlign: 'center', margin: '30px 0' }}>
          <a
            href={data.loginUrl}
            style={{
              background: emailConfig.colors.primary,
              color: emailConfig.colors.background.light,
              padding: '12px 24px',
              borderRadius: '4px',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            Login to Your Account
          </a>
        </div>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          Thank you for joining {emailConfig.company.name}. We are excited to
          have you as part of our community!
        </p>
      </div>

      <Footer />
    </div>
  );
};
