import * as React from 'react';
import { Section, Img, Text } from '@react-email/components';
import { emailConfig } from '../email.config';

export const Header = () => {
  const { company, colors } = emailConfig;

  return (
    <Section
      style={{
        backgroundColor: colors.background.white,
        padding: '20px',
        textAlign: 'center' as const,
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      <Img
        src={company.logo.url}
        alt={company.logo.alt}
        width={company.logo.width}
        height={company.logo.height}
        style={{
          margin: '0 auto',
        }}
      />
      <Text
        style={{
          fontSize: '16px',
          color: colors.text.secondary,
          marginTop: '8px',
          marginBottom: '0',
        }}
      >
        {company.tagline}
      </Text>
    </Section>
  );
};
