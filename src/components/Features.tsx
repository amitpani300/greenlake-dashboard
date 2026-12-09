
import {
  Box,
  Heading,
  Text,
  Button,
  Card,
  CardBody,
} from "grommet";

const features = [
  {
    title: "Hybrid Cloud",
    description:
      "Connect and manage public cloud, private cloud, and on-premises infrastructure through one platform.",
    number: "01",
  },
  {
    title: "AI and Analytics",
    description:
      "Use intelligent insights and analytics to improve IT operations and business decisions.",
    number: "02",
  },
  {
    title: "Infrastructure Management",
    description:
      "Monitor, manage, and optimize your IT infrastructure from a centralized platform.",
    number: "03",
  },
  {
    title: "Security and Governance",
    description:
      "Improve visibility, control, and security across your enterprise infrastructure.",
    number: "04",
  },
];

const Features = () => {
  return (
    <Box
      id="platform-features"
      width="100%"
      pad={{
        horizontal: "large",
        vertical: "xlarge",
      }}
      background="#F5F7F6"
      gap="large"
    >
      {/* Section Heading */}
      <Box
        align="center"
        gap="small"
      >
        <Text
          color="#01A982"
          weight="bold"
          size="small"
        >
          ONE UNIFIED PLATFORM
        </Text>

        <Heading
          level={2}
          margin="none"
          textAlign="center"
        >
          Everything you need to manage IT
        </Heading>

        <Text
          color="#555555"
          textAlign="center"
          size="medium"
        >
          Simplify your IT environment with powerful
          enterprise capabilities.
        </Text>
      </Box>

      {/* Feature Cards */}
      <Box
        direction="row-responsive"
        wrap
        gap="medium"
        margin={{ top: "medium" }}
      >
        {features.map((feature) => (
          <Card
            key={feature.number}
            background="white"
            elevation="none"
            border={{
              color: "#E5EAE8",
              size: "1px",
            }}
            round="small"
            flex="grow"
            width="medium"
          >
            <CardBody
              pad="large"
              gap="medium"
            >
              <Heading
                level={3}
                color="#01A982"
                margin="none"
              >
                {feature.number}
              </Heading>

              <Heading
                level={3}
                margin="none"
              >
                {feature.title}
              </Heading>

              <Text color="#555555">
                {feature.description}
              </Text>

              <Button
                label="Learn more"
                color="#01A982"
                plain
                alignSelf="start"
              />
            </CardBody>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Features;
