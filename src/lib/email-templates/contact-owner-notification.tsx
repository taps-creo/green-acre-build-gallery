import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Link,
} from "@react-email/components";
import { OWNER_NOTIFICATION_EMAIL } from "../contact";
import type { TemplateEntry } from "./registry";

interface Props {
  reference?: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  description?: string;
}

function ContactOwnerNotification(props: Props) {
  const fields = [
    ["Reference", props.reference],
    ["Name", props.name],
    ["Company", props.company],
    ["Email", props.email],
    ["Phone", props.phone],
    ["Project type", props.projectType],
    ["Budget", props.budget],
    ["Timeline", props.timeline],
  ];
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>A new project enquiry has been saved for Green Acre Designs.</Preview>
      <Body style={body}>
        <Container style={container}>
          <Text style={brand}>GREEN ACRE DESIGNS</Text>
          <Heading style={heading}>New project enquiry</Heading>
          <Text>The website has saved a new contact request.</Text>
          <Section>
            {fields.map(([label, value]) => (
              <Text key={label} style={field}>
                <strong>{label}</strong>
                <br />
                {value || "Not provided"}
              </Text>
            ))}
          </Section>
          <Text style={field}>
            <strong>Project description</strong>
            <br />
            {props.description || "Not provided"}
          </Text>
          {props.email && (
            <Link href={`mailto:${props.email}`} style={link}>
              Reply to this enquiry
            </Link>
          )}
          <Text style={footer}>greenacredesigns.co.za</Text>
        </Container>
      </Body>
    </Html>
  );
}

export const template = {
  component: ContactOwnerNotification,
  subject: (data: Record<string, string>) =>
    `${data["name"]} made an enquiry about ${data["projectType"]}`.replace(/\s+/g, " "),
  displayName: "Contact form owner notification",
  to: OWNER_NOTIFICATION_EMAIL,
  previewData: {
    name: "Example enquiry",
    reference: "Preview only",
    projectType: "Exhibition stand",
    description: "A project enquiry will appear here.",
  },
} satisfies TemplateEntry;

const body = { backgroundColor: "#ffffff", color: "#16282c", fontFamily: "Arial, sans-serif" };
const container = { padding: "32px 24px", maxWidth: "560px" };
const brand = { color: "#916e34", fontSize: "12px", fontWeight: 700 };
const heading = { fontFamily: "Georgia, serif", fontSize: "30px", fontWeight: 400 };
const field = {
  fontSize: "15px",
  lineHeight: "24px",
  whiteSpace: "pre-wrap" as const,
  overflowWrap: "anywhere" as const,
};
const link = { color: "#16282c", textDecoration: "underline" };
const footer = { fontSize: "12px", color: "#657174", marginTop: "32px" };
