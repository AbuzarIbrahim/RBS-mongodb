import * as React from 'react';
import { Html, Section, Text, Heading } from '@react-email/components';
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

export const UserContactFormSubmitted = ({
  data,
}: {
  data: ContactFormData;
}) => {
  const { colors } = emailConfig;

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
            Thank You for Contacting Friends Campus!
          </Heading>
          <Text
            style={{
              fontSize: '16px',
              color: colors.text.secondary,
              marginBottom: '24px',
              textAlign: 'center',
            }}
          >
            We have received your inquiry and will get back to you shortly.
          </Text>

          <Section
            style={{
              marginTop: '24px',
              borderTop: `1px solid ${colors.border}`,
              paddingTop: '24px',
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
              Your Details:
            </Heading>

            <Text
              style={{
                fontSize: '16px',
                color: colors.text.primary,
                marginBottom: '8px',
              }}
            >
              <strong>Name:</strong> {data.fullName}
            </Text>
            <Text
              style={{
                fontSize: '16px',
                color: colors.text.primary,
                marginBottom: '8px',
              }}
            >
              <strong>Mobile:</strong> {data.mobileNo}
            </Text>
            <Text
              style={{
                fontSize: '16px',
                color: colors.text.primary,
                marginBottom: '8px',
              }}
            >
              <strong>Email:</strong> {data.email}
            </Text>
            <Text
              style={{
                fontSize: '16px',
                color: colors.text.primary,
                marginBottom: '8px',
              }}
            >
              <strong>Education Level:</strong> {getEducationLevel(data.type)}
            </Text>
            {data.class && (
              <Text
                style={{
                  fontSize: '16px',
                  color: colors.text.primary,
                  marginBottom: '8px',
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
                  marginBottom: '8px',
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
                  marginBottom: '8px',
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
                  marginBottom: '8px',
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
                  marginBottom: '8px',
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
                  marginBottom: '8px',
                }}
              >
                <strong>City:</strong> {data.city}
              </Text>
            )}
          </Section>

          <Text
            style={{
              fontSize: '16px',
              color: colors.text.secondary,
              marginTop: '24px',
              textAlign: 'center',
            }}
          >
            Our team will contact you within 24 hours to discuss your
            requirements.
          </Text>
        </Section>
      </Section>
      <Footer />
    </Html>
  );
};
