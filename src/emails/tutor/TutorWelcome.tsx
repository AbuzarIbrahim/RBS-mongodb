import * as React from 'react';
import { emailConfig } from '../email.config';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

interface TutorWelcomeData {
  name: string;
}

export const TutorWelcomeEmail = ({ data }: { data: TutorWelcomeData }) => {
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
          Dear {data.name},
        </p>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          We are delighted to welcome you as a tutor on Friends Campus! Thank
          you for choosing to be part of our growing educational community. Your
          expertise and dedication to teaching will make a significant impact on
          our students' learning journey.
        </p>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          As a tutor on our platform, you'll have the opportunity to:
        </p>

        <ul
          style={{
            marginBottom: '20px',
            paddingLeft: '20px',
            color: emailConfig.colors.text.secondary,
          }}
        >
          <li style={{ marginBottom: '10px' }}>
            Share your knowledge with eager students
          </li>
          <li style={{ marginBottom: '10px' }}>
            Create engaging online classes
          </li>
          <li style={{ marginBottom: '10px' }}>
            Build your professional teaching portfolio
          </li>
          <li style={{ marginBottom: '10px' }}>
            Connect with students from around the world
          </li>
        </ul>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          Our team is here to support you every step of the way. If you have any
          questions or need assistance, please don't hesitate to reach out to
          our support team.
        </p>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          We look forward to seeing you inspire and educate students on Friends
          Campus!
        </p>

        <p
          style={{
            color: emailConfig.colors.text.secondary,
            marginBottom: '15px',
          }}
        >
          Best regards,
          <br />
          The {emailConfig.company.name} Team
        </p>
      </div>

      <Footer />
    </div>
  );
};
