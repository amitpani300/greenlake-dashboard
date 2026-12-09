
import {
  Anchor,
  Box,
  Button,
  Heading,
  Image,
  ResponsiveContext,
  Text,
} from "grommet";
import {
  Cloud,
  Database,
  Deploy,
  Monitor,
  Server,
  ShieldSecurity,
  Workshop,
} from "grommet-icons";
import { useContext } from "react";

const cloudServices = [
  {
    title: "Private cloud management",
    description:
      "Manage and optimize turnkey private cloud solutions with a unified platform experience.",
    icon: <Cloud color="brand" size="xlarge" />,
    label: "Explore private cloud",
    link: "https://www.hpe.com/in/en/products/private-cloud.html",
  },
  {
    title: "Observability and insights",
    description:
      "Get full-stack observability, predictive insights, and intelligent automation across your IT environment.",
    icon: <Monitor color="brand" size="xlarge" />,
    label: "Explore GreenLake Intelligence",
    link: "/services/intelligence",
  },
  {
    title: "Infrastructure management",
    description:
      "Simplify server management with AI-driven insights and centralized infrastructure visibility.",
    icon: <Server color="brand" size="xlarge" />,
    label: "Explore infrastructure",
    link: "/solutions",
  },
];

const platformLinks = [
  {
    title: "GreenLake Intelligence",
    description:
      "Use intelligent AI agents to help simplify and optimize IT operations.",
    icon: <Database color="brand" size="large" />,
    link: "/services/intelligence",
    action: "Explore intelligence",
  },
  {
    title: "Interactive demos",
    description:
      "Discover how GreenLake works through interactive product demonstrations.",
    icon: <Workshop color="brand" size="large" />,
    link: "https://paths.ext.hpe.com",
    action: "Explore demos",
  },
  {
    title: "GreenLake Marketplace",
    description:
      "Discover services and solutions available through the GreenLake ecosystem.",
    icon: <Deploy color="brand" size="large" />,
    link: "https://marketplace.greenlake.hpe.com",
    action: "Visit marketplace",
  },
];

const benefits = [
  {
    title: "Streamline IT operations",
    description:
      "Optimize your hybrid environment across compute, storage, networking, private cloud, and edge infrastructure.",
    icon: <Server color="brand" size="large" />,
  },
  {
    title: "Unify and secure data",
    description:
      "Manage and protect your data infrastructure while maintaining control across your environment.",
    icon: <ShieldSecurity color="brand" size="large" />,
  },
  {
    title: "Accelerate AI value",
    description:
      "Move AI initiatives from pilot to production with better visibility, insights, and operational consistency.",
    icon: <Database color="brand" size="large" />,
  },
];

const Home = () => {
  const size = useContext(ResponsiveContext);
  const isSmall = size === "small";

  const sectionPadding = {
    horizontal: isSmall ? "medium" : "xlarge",
    vertical: "large",
  };

  const openLink = (link: string) => {
    if (link.startsWith("http")) {
      window.open(link, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = link;
    }
  };

  return (
    <Box background="background" width="100%" flex="grow" gap="none">
      {/* GreenLake Hero */}
      <Box
        background="dark-1"
        pad={sectionPadding}
        gap="medium"
      >
        <Box width="large" gap="medium">
          <Text color="white" size="small" weight="bold">
            HYBRID CLOUD MANAGEMENT
          </Text>

          <Heading
            level={1}
            color="white"
            size={isSmall ? "large" : "xlarge"}
            margin="none"
          >
            HPE GreenLake
          </Heading>

          <Heading
            level={2}
            color="white"
            size={isSmall ? "medium" : "large"}
            margin="none"
          >
            Simplify IT. Transform faster.
          </Heading>

          <Text color="white" size="medium">
            Experience a unified platform to run and manage your
            hybrid landscape, streamline IT operations, unify and
            secure data, and accelerate AI from pilot to production.
          </Text>

          <Box direction="row" gap="small" wrap>
            <Button
              primary
              label="Explore solutions"
              onClick={() => openLink("/solutions")}
            />

            <Button
              label="Discover GreenLake"
              color="white"
              onClick={() =>
                openLink("https://www.hpe.com/in/en/greenlake.html")
              }
            />
          </Box>
        </Box>
      </Box>

      {/* GreenLake Platform Preview */}
      <Box pad={sectionPadding} gap="medium">
        <Box gap="small" width="large">
          <Text color="brand" size="small" weight="bold">
            ONE UNIFIED PLATFORM
          </Text>

          <Heading level={2} size="large" margin="none">
            Your hybrid cloud, managed in one place
          </Heading>

          <Text color="text-weak" size="medium">
            Get visibility and control across your infrastructure.
            Manage services, monitor your environment, and simplify
            operations through the GreenLake platform.
          </Text>
        </Box>

        <Box
          background="background-front"
          border={{ color: "border", size: "1px" }}
          round="small"
          pad={isSmall ? "small" : "medium"}
          gap="small"
        >
          <Image
            src="https://www.hpe.com/content/dam/hpe/shared-publishing/images-norend/marquee-png/GreenLake-screenshot-2400x842.png"
            alt="HPE GreenLake platform dashboard showing its cloud management experience"
            fit="contain"
            fill
          />

          <Text size="xsmall" color="text-weak">
            GreenLake platform experience
          </Text>
        </Box>
      </Box>

      {/* Cloud Services */}
      <Box pad={sectionPadding} gap="medium" background="background-back">
        <Box gap="small" width="large">
          <Text color="brand" size="small" weight="bold">
            EXPLORE THE PLATFORM
          </Text>

          <Heading level={2} size="large" margin="none">
            Start exploring cloud services
          </Heading>

          <Text color="text-weak" size="small">
            Platform-based services to provision and operate your
            private and hybrid clouds, optimize your infrastructure,
            and more.
          </Text>
        </Box>

        <Box direction="row" wrap gap="medium">
          {cloudServices.map((service) => (
            <Box
              key={service.title}
              flex="grow"
              basis="280px"
              background="background-front"
              border={{ color: "border", size: "1px" }}
              round="small"
              pad="medium"
              gap="medium"
            >
              {service.icon}

              <Heading level={3} size="medium" margin="none">
                {service.title}
              </Heading>

              <Text color="text-weak" size="small">
                {service.description}
              </Text>

              <Anchor
                label={service.label}
                href={service.link}
                color="brand"
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* Platform Shortcuts */}
      <Box pad={sectionPadding} gap="medium">
        <Box gap="small">
          <Text color="brand" size="small" weight="bold">
            DISCOVER MORE
          </Text>

          <Heading level={2} size="large" margin="none">
            Move faster with GreenLake
          </Heading>

          <Text color="text-weak" size="small">
            Explore tools and experiences that help you get more
            value from your hybrid IT environment.
          </Text>
        </Box>

        <Box direction="row" wrap gap="medium">
          {platformLinks.map((item) => (
            <Box
              key={item.title}
              flex="grow"
              basis="220px"
              background="background-front"
              border={{ color: "border", size: "1px" }}
              round="small"
              pad="medium"
              gap="small"
            >
              {item.icon}

              <Heading level={3} size="medium" margin="none">
                {item.title}
              </Heading>

              <Text color="text-weak" size="small">
                {item.description}
              </Text>

              <Anchor
                label={item.action}
                href={item.link}
                color="brand"
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* GreenLake Benefits */}
      <Box pad={sectionPadding} background="background-back" gap="medium">
        <Box gap="small" width="large">
          <Text color="brand" size="small" weight="bold">
            WHY GREENLAKE
          </Text>

          <Heading level={2} size="large" margin="none">
            Move faster and transform with confidence
          </Heading>

          <Text color="text-weak" size="small">
            Run and manage your entire hybrid landscape with one
            unified, intelligent platform.
          </Text>
        </Box>

        <Box direction="row" wrap gap="medium">
          {benefits.map((benefit) => (
            <Box
              key={benefit.title}
              flex="grow"
              basis="260px"
              background="background-front"
              border={{ color: "border", size: "1px" }}
              round="small"
              pad="medium"
              gap="small"
            >
              {benefit.icon}

              <Heading level={3} size="medium" margin="none">
                {benefit.title}
              </Heading>

              <Text color="text-weak" size="small">
                {benefit.description}
              </Text>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Customer Stories */}
      <Box pad={sectionPadding} gap="medium">
        <Box gap="small">
          <Text color="brand" size="small" weight="bold">
            CUSTOMER SUCCESS
          </Text>

          <Heading level={2} size="large" margin="none">
            GreenLake success stories
          </Heading>

          <Text color="text-weak" size="small">
            See how organizations use GreenLake to modernize
            infrastructure and improve business outcomes.
          </Text>
        </Box>

        <Box direction="row" wrap gap="medium">
          {[
            {
              name: "Lupin Pharmaceuticals",
              description:
                "Transforming patient care with data insights and reliable infrastructure.",
            },
            {
              name: "Joyuus",
              description:
                "Transforming how healthcare is delivered through data and technology.",
            },
            {
              name: "Saskatchewan Polytechnic",
              description:
                "Enabling students and faculty to learn and collaborate from anywhere.",
            },
          ].map((story) => (
            <Box
              key={story.name}
              flex="grow"
              basis="220px"
              border={{ color: "border", size: "1px" }}
              round="small"
              pad="medium"
              gap="small"
            >
              <Heading level={3} size="medium" margin="none">
                {story.name}
              </Heading>

              <Text size="small" color="text-weak">
                {story.description}
              </Text>

              <Anchor
                href="https://www.hpe.com/in/en/greenlake.html"
                target="_blank"
                rel="noreferrer"
                label="Read customer story"
                color="brand"
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* Contact Section */}
      <Box
        id="contact"
        background="dark-1"
        pad={sectionPadding}
        align="center"
        gap="medium"
      >
        <Heading level={2} color="white" margin="none">
          Ready to transform your IT?
        </Heading>

        <Text color="white" size="medium">
          Discover how HPE GreenLake can help your organization.
        </Text>

        <Button
          primary
          label="Get in touch"
          onClick={() =>
            openLink("https://www.hpe.com/in/en/contact-hpe.html")
          }
        />
      </Box>
    </Box>
  );
};

export default Home;
