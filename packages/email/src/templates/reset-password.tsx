import {
  Html,
  Head,
  Body,
  Container,
  Text,
  Button,
  Link,
  Section,
} from "@react-email/components";

interface ResetPasswordEmailProps {
  name: string;
  resetURL: string;
}

export const ResetPasswordEmail = ({
  name,
  resetURL,
}: ResetPasswordEmailProps) => {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Section>
            <Text style={heading}>Password Reset Request</Text>

            <Text style={paragraph}>
              Hi {name}, we received a request to reset your password.
            </Text>

            <Text style={paragraph}>
              Click the button below to set a new password. This link will
              expire in 1 hour for security reasons.
            </Text>

            <Button style={button} href={resetURL}>
              Reset Password
            </Button>

            <Text style={paragraph}>
              If you didn’t request this, you can safely ignore this email.
            </Text>

            <Text style={footer}>
              — The Digital Asset Team
              <br />
              <Link href="https://digital-asset.local" style={link}>
                digital-asset.local
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

const main = {
  backgroundColor: "#f8fafc",
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
};

const container = {
  margin: "40px auto",
  padding: "32px",
  maxWidth: "480px",
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
};

const heading = {
  fontSize: "22px",
  fontWeight: "600",
  color: "#111827",
  marginBottom: "12px",
};

const paragraph = {
  fontSize: "15px",
  color: "#374151",
  lineHeight: "22px",
  marginBottom: "16px",
};

const button = {
  backgroundColor: "#111827",
  color: "#ffffff",
  padding: "12px 20px",
  borderRadius: "6px",
  textDecoration: "none",
  fontWeight: "500",
  display: "inline-block",
  marginBottom: "24px",
};

const footer = {
  fontSize: "13px",
  color: "#9ca3af",
  borderTop: "1px solid #e5e7eb",
  paddingTop: "16px",
  marginTop: "24px",
};

const link = {
  color: "#6b7280",
  textDecoration: "none",
};
