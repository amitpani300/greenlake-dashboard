
import {
  Anchor,
  Box,
  Text,
  ResponsiveContext,
} from "grommet";
import { useContext } from "react";

const sections = [
  {
    title: "Company",
    links: [
      "About HPE",
      "Accessibility",
      "Careers",
      "Corporate responsibility",
      "Hewlett Packard Labs",
      "Investor relations",
      "Leadership",
      "Public policy",
      "Ampool India Private Limited",
      "Hewlett Packard Enterprise India Private Limited",
    ],
  },
  {
    title: "Support",
    links: [
      "Operational support services",
      "Product return and recycling",
      "Product support",
      "Software and drivers",
      "Warranty check",
    ],
  },
  {
    title: "Events and news",
    links: [
      "Events",
      "HPE Discover",
      "Local events",
      "Newsroom",
    ],
  },
  {
    title: "Customer resources",
    links: [
      "Contact Us",
      "Digital Trust Center",
      "Education and training",
      "Email signup",
      "Enterprise glossary",
      "Financial services",
      "HPE communities",
      "HPE customer centers",
      "HPE sign in",
    ],
  },
  {
    title: "Partners",
    links: [
      "Certifications",
      "Find a partner",
      "Partner programs",
    ],
  },
];

const footerUrl = "https://www.hpe.com/in/en/home.html";

const Footer = () => {
  const size = useContext(ResponsiveContext);

  const isMobile = size === "small";
  const isTablet = size === "medium";

  const columnWidth = isMobile
    ? "100%"
    : isTablet
      ? "30%"
      : "18%";

  return (
    <Box
      as="footer"
      width="100%"
      background="#000000"
      gap="none"
    >
      {/* Top action links */}
      <Box
        direction="row"
        align="center"
        wrap
        gap="large"
        pad={{
          horizontal: "32px",
          vertical: "18px",
        }}
      >
        {["How to buy", "Product support", "Chat with us"].map(
          (item) => (
            <Anchor
              key={item}
              href={footerUrl}
              label={item}
              color="#ffffff"
              size="small"
            />
          )
        )}
      </Box>

      <Box
        border={{
          side: "top",
          color: "#444444",
        }}
      />

      {/* Footer columns */}
      <Box
        direction="row"
        justify="between"
        align="start"
        wrap
        gap={{ column: "24px", row: "24px" }}
        pad={{
          horizontal: "32px",
          top: "28px",
          bottom: "30px",
        }}
      >
        {sections.map((section) => (
          <Box
            key={section.title}
            width={columnWidth}
            gap="small"
          >
            <Text
              color="#ffffff"
              weight="bold"
              size="small"
              margin={{ bottom: "xsmall" }}
            >
              {section.title}
            </Text>

            {section.links.map((link) => (
              <Anchor
                key={link}
                href={footerUrl}
                label={link}
                color="#cccccc"
                size="xsmall"
              />
            ))}
          </Box>
        ))}
      </Box>

      <Box
        border={{
          side: "top",
          color: "#444444",
        }}
      />

      {/* Bottom legal section */}
      <Box
        direction={isMobile ? "column" : "row"}
        justify="between"
        align={isMobile ? "start" : "center"}
        wrap
        gap="medium"
        pad={{
          horizontal: "32px",
          vertical: "18px",
        }}
      >
        <Text color="#cccccc" size="xsmall">
          © Copyright 2026 Hewlett Packard Enterprise Development LP
        </Text>

        <Box
          direction="row"
          align="center"
          wrap
          gap="medium"
        >
          {["Privacy", "Terms of Use", "Sitemap"].map((item) => (
            <Anchor
              key={item}
              href={footerUrl}
              label={item}
              color="#cccccc"
              size="xsmall"
            />
          ))}

          <Anchor
            href={footerUrl}
            label="India (en)"
            color="#ffffff"
            size="xsmall"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
