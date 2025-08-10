import * as React from 'react';
import { Section, Link, Text } from '@react-email/components';
import { emailConfig } from '../email.config';

export const Footer = () => {
  const { social, contact, company, colors } = emailConfig;

  return (
    <Section
      style={{
        backgroundColor: colors.background.white,
        padding: '20px',
        textAlign: 'center' as const,
        borderTop: `1px solid ${colors.border}`,
      }}
    >
      <Text
        style={{
          fontSize: '14px',
          color: colors.text.secondary,
          marginBottom: '12px',
        }}
      >
        Connect with us
      </Text>
      <Section
        style={{
          marginBottom: '16px',
        }}
      >
        {Object.entries(social).map(([platform, data], index, array) => (
          <Link
            key={platform}
            style={{
              color: colors.text.link,
              textDecoration: 'none',
              marginRight: index === array.length - 1 ? undefined : '16px',
            }}
            href={data.url}
          >
            {data.label}
          </Link>
        ))}
      </Section>
      <Text
        style={{
          fontSize: '12px',
          color: colors.text.secondary,
          marginBottom: '8px',
        }}
      >
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </Text>
      <Text
        style={{
          fontSize: '12px',
          color: colors.text.secondary,
        }}
      >
        Contact us: {contact.email} | {contact.phone}
      </Text>
    </Section>
  );
};
