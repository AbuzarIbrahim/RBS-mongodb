import * as React from 'react';
import { Html, Section, Text, Heading, Button } from '@react-email/components';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactFormType } from '../../modules/contact-forms/entities/contact-form.entity';
import { emailConfig } from '../email.config';

interface ContactFormData {
  fullName: string;
  mobileNo: string;
  email: string;
  class?: string;
  subject?: string;
  schoolName?: string;
  city?: string;
  location?: string;
  board?: string;
  program?: string;
  type: ContactFormType;
}

export const AdminContactFormNotification = ({
  data,
}: {
  data: ContactFormData;
}) => {
  const { colors, admin } = emailConfig;

  const getEducationLevel = (type: ContactFormType) => {
    switch (type) {
      case ContactFormType.PRIMARY:
        return 'KG to 4th Grade';
      case ContactFormType.MIDDLE:
        return '5th to 10th Grade';
      case ContactFormType.SENIOR:
        return '11th and 12th Grade';
      default:
        return type;
    }
  };

  return (
    <Html lang="en">
      <Header />
      <Section
        style={{ padding: '20px 0', backgroundColor: colors.background.light }}
      >
        <Section
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '32px',
            backgroundColor: colors.background.white,
            borderRadius: '8px',
          }}
        >
          <Heading
            as="h1"
            style={{
              fontSize: '24px',
              fontWeight: 600,
              textAlign: 'center',
              color: colors.text.primary,
              marginBottom: '16px',
            }}
          >
            New Contact Form Submission
          </Heading>
          <Text
            style={{
              fontSize: '16px',
              color: colors.text.secondary,
              marginBottom: '24px',
              textAlign: 'center',
            }}
          >
            A new student has submitted a contact form. Please review their
            details below.
          </Text>

          <Section
            style={{
              marginTop: '24px',
              borderTop: `1px solid ${colors.border}`,
              paddingTop: '24px',
              backgroundColor: colors.background.light,
              padding: '20px',
              borderRadius: '6px',
            }}
          >
            <Heading
              as="h2"
              style={{
                fontSize: '18px',
                fontWeight: 600,
                color: colors.text.primary,
                marginBottom: '16px',
              }}
            >
              Student Information
            </Heading>

            <Text
              style={{
                fontSize: '16px',
                color: colors.text.primary,
                marginBottom: '12px',
              }}
            >
              <strong>Name:</strong> {data.fullName}
            </Text>
            <Text
              style={{
                fontSize: '16px',
                color: colors.text.primary,
                marginBottom: '12px',
              }}
            >
              <strong>Mobile:</strong> {data.mobileNo}
            </Text>
            <Text
              style={{
                fontSize: '16px',
                color: colors.text.primary,
                marginBottom: '12px',
              }}
            >
              <strong>Email:</strong> {data.email}
            </Text>
            <Text
              style={{
                fontSize: '16px',
                color: colors.text.primary,
                marginBottom: '12px',
              }}
            >
              <strong>Education Level:</strong> {getEducationLevel(data.type)}
            </Text>
            {data.class && (
              <Text
                style={{
                  fontSize: '16px',
                  color: colors.text.primary,
                  marginBottom: '12px',
                }}
              >
                <strong>Class:</strong> {data.class}
              </Text>
            )}
            {data.subject && (
              <Text
                style={{
                  fontSize: '16px',
                  color: colors.text.primary,
                  marginBottom: '12px',
                }}
              >
                <strong>Subject Interest:</strong> {data.subject}
              </Text>
            )}
            {data.schoolName && (
              <Text
                style={{
                  fontSize: '16px',
                  color: colors.text.primary,
                  marginBottom: '12px',
                }}
              >
                <strong>School:</strong> {data.schoolName}
              </Text>
            )}
            {data.board && (
              <Text
                style={{
                  fontSize: '16px',
                  color: colors.text.primary,
                  marginBottom: '12px',
                }}
              >
                <strong>Board:</strong> {data.board}
              </Text>
            )}
            {data.program && (
              <Text
                style={{
                  fontSize: '16px',
                  color: colors.text.primary,
                  marginBottom: '12px',
                }}
              >
                <strong>Program Interest:</strong> {data.program}
              </Text>
            )}
            {data.city && (
              <Text
                style={{
                  fontSize: '16px',
                  color: colors.text.primary,
                  marginBottom: '12px',
                }}
              >
                <strong>City:</strong> {data.city}
              </Text>
            )}
            {data.location && (
              <Text
                style={{
                  fontSize: '16px',
                  color: colors.text.primary,
                  marginBottom: '12px',
                }}
              >
                <strong>Location:</strong> {data.location}
              </Text>
            )}
          </Section>

          <Section style={{ textAlign: 'center', marginTop: '32px' }}>
            <Button
              href={admin.dashboard.contactForms}
              style={{
                backgroundColor: colors.primary,
                color: colors.background.white,
                padding: '12px 24px',
                borderRadius: '6px',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              View in Dashboard
            </Button>
          </Section>

          <Text
            style={{
              fontSize: '14px',
              color: colors.text.secondary,
              marginTop: '24px',
              textAlign: 'center',
            }}
          >
            Please respond to this inquiry within 24 hours.
          </Text>
        </Section>
      </Section>
      <Footer />
    </Html>
  );
};
