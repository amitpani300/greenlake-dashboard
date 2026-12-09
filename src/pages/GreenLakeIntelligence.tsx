
import React, { useContext } from "react";
import {
  Anchor,
  Box,
  Button,
  Grid,
  Image,
  ResponsiveContext,
  Text,
} from "grommet";
import PageLayout from "../components/PageLayout/PageLayout";

const HPE_URL =
  "https://www.hpe.com/in/en/greenlake/intelligence.html";

const HERO_IMAGE =
  "https://www.hpe.com/content/dam/hpe/shared-publishing/images-norend/generic-named/u-w/VisualLanguage-Backgrounds-B-16-9.jpg";

const INTELLIGENCE_IMAGE =
  "https://www.hpe.com/content/dam/hpe/shared-publishing/images-norend/screenshots/GreenLake-Intelligence-Light-3D-1920x1600.jpg";

const USE_CASE_IMAGE =
  "https://www.hpe.com/content/dam/hpe/shared-publishing/images-norend/webinars/GreenLake-Intelligence-Agentic-AI-for-resilient-efficient-IT-video-screenshot-16-9.jpg";

const intelligenceCapabilities = [
  {
    title: "Deep intelligence where it matters",
    description:
      "AI agents understand enterprise IT, from applications and workloads to infrastructure, and act on your intent.",
  },
  {
    title: "Break down the silos",
    description:
      "Agents collaborate across infrastructure layers and domains, sharing context to solve complex problems.",
  },
  {
    title: "Bring opportunities to you",
    description:
      "Always-on recommendations help identify opportunities for intelligent optimization.",
  },
  {
    title: "Action, not just answers",
    description:
      "Automate manual IT tasks with autonomous agents that can take action subject to your approval.",
  },
];

const useCases = [
  {
    title: "Diagnosing an application performance issue",
    description:
      "An application becomes slow. The observability agent correlates alerts across infrastructure, applications and services. It collaborates with the networking agent to identify a degraded network switch and recommends a solution.",
    image: USE_CASE_IMAGE,
  },
  {
    title: "Workload optimization and orchestration",
    description:
      "AI agents collaborate to evaluate cost, performance, latency and security requirements and recommend the best workload placement across private and public clouds.",
    image: INTELLIGENCE_IMAGE,
  },
  {
    title: "Proactive issue resolution",
    description:
      "A sustainability agent identifies abnormal power consumption and correlates it with an earlier hardware wellness alert. After approval, a repair case can be created.",
    image: USE_CASE_IMAGE,
  },
  {
    title: "Onboarding a new device",
    description:
      "Ask the assistant to onboard a network switch. It collects device information, identifies the appropriate subscription and management service, and presents the actions for approval.",
    image: INTELLIGENCE_IMAGE,
  },
];

const SectionTitle = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <Text
    size="26px"
    weight="bold"
    color="#222222"
  >
    {children}
  </Text>
);

const SectionDescription = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <Text
    size="14px"
    color="#555555"
    style={{ lineHeight: 1.6 }}
  >
    {children}
  </Text>
);

const FullWidthImage = ({
  src,
  height = "300px",
  fit = "cover",
}: {
  src: string;
  height?: string;
  fit?: "cover" | "contain";
}) => (
  <Box
    width="100%"
    height={height}
    overflow="hidden"
    round="medium"
    background="#F5F7F7"
  >
    <Image
      src={src}
      fit={fit}
      fill
    />
  </Box>
);

const SectionContainer = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <Box
    width="100%"
    gap="medium"
  >
    {children}
  </Box>
);

const GreenLakeIntelligence: React.FC = () => {
  const size = useContext(ResponsiveContext);
  const isSmall = size === "small";

  const columns = isSmall
    ? ["auto"]
    : ["flex", "flex"];

  const openHPE = () => {
    window.open(HPE_URL, "_blank", "noopener,noreferrer");
  };

  const scrollToCapabilities = () => {
    document
      .getElementById("intelligence-capabilities")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <PageLayout >
    <Box
      width="100%"
      background="#FFFFFF"
      pad={{
        horizontal: isSmall ? "medium" : "large",
        vertical: "large",
      }}
      gap="xlarge"
      style={{ boxSizing: "border-box" }}
    >
      {/* HERO SECTION */}

      <Grid
        columns={columns}
        gap="large"
        align="center"
      >
        <Box
          gap="medium"
          pad={{ vertical: "medium" }}
        >
          <Text
            size="small"
            weight="bold"
            color="#01A982"
          >
            HPE GREENLAKE
          </Text>

          <Text
            size={isSmall ? "30px" : "42px"}
            weight="bold"
            color="#222222"
          >
            GreenLake Intelligence
          </Text>

          <Text
            size="18px"
            color="#333333"
            style={{ lineHeight: 1.5 }}
          >
            Supercharge your IT operations with a mesh of
            intelligent AI agents that work together to solve
            problems across your hybrid IT environment.
          </Text>

          <SectionDescription>
            Give your infrastructure the ability to think,
            learn and act, helping teams move faster,
            reduce risk and unlock more value from data.
          </SectionDescription>

          <Box
            direction="row"
            wrap
            gap="small"
            margin={{ top: "small" }}
          >
            <Button
              primary
              size="medium"
              label="Explore Intelligence"
              onClick={scrollToCapabilities}
            />

            <Button
              size="medium"
              label="View HPE Website"
              onClick={openHPE}
            />
          </Box>
        </Box>

        <FullWidthImage
          src={HERO_IMAGE}
          height={isSmall ? "220px" : "380px"}
          fit="cover"
        />
      </Grid>

      {/* EXPLAINER SECTION */}

      <Box
        background="#F5F7F7"
        pad={isSmall ? "medium" : "large"}
        round="medium"
        gap="medium"
      >
        <SectionTitle>
          GreenLake Intelligence: Agentic AI for resilient,
          efficient IT
        </SectionTitle>

        <SectionDescription>
          Discover how intelligent agents collaborate to
          simplify enterprise IT operations.
        </SectionDescription>

        <Anchor
          href={HPE_URL}
          target="_blank"
          label="View the explainer on HPE"
          color="#008567"
          size="small"
        />
      </Box>

      {/* CAPABILITIES */}

      <SectionContainer>
        <Box
          id="intelligence-capabilities"
          gap="small"
        >
          <SectionTitle>
            Deep intelligence where it matters
          </SectionTitle>

          <SectionDescription>
            An intelligent agent ecosystem designed to
            understand, collaborate, recommend and act.
          </SectionDescription>
        </Box>

        <Grid
          columns={columns}
          gap="medium"
        >
          {intelligenceCapabilities.map((item) => (
            <Box
              key={item.title}
              background="#FFFFFF"
              border={{
                color: "#E1E5E5",
                size: "1px",
              }}
              pad="medium"
              round="medium"
              gap="small"
            >
              <Box
                width="40px"
                height="4px"
                background="#01A982"
                round="small"
              />

              <Text
                size="16px"
                weight="bold"
                color="#008567"
              >
                {item.title}
              </Text>

              <SectionDescription>
                {item.description}
              </SectionDescription>
            </Box>
          ))}
        </Grid>
      </SectionContainer>

      {/* COLLECTIVE INTELLIGENCE */}

      <Box
        background="#F5F7F7"
        pad={isSmall ? "medium" : "large"}
        round="medium"
        gap="medium"
      >
        <SectionTitle>
          What collective intelligence looks like
        </SectionTitle>

        <SectionDescription>
          Multiple, domain-specific language models trained
          on HPE data form an agentic mesh. These agents
          collaborate to automate processes, manage workflows
          and help prevent IT problems across clouds,
          domains, tools and tasks.
        </SectionDescription>

        <FullWidthImage
          src={INTELLIGENCE_IMAGE}
          height={isSmall ? "240px" : "460px"}
          fit="contain"
        />

        <Text
          size="small"
          weight="bold"
          color="#008567"
          textAlign="center"
        >
          One intelligent mesh. Multiple collaborating agents.
        </Text>
      </Box>

      {/* USE CASES */}

      <SectionContainer>
        <Box gap="small">
          <SectionTitle>
            GreenLake Intelligence in action
          </SectionTitle>

          <SectionDescription>
            Explore how agentic AI can accelerate enterprise
            IT operations through practical use cases.
          </SectionDescription>
        </Box>

        <Grid
          columns={columns}
          gap="medium"
        >
          {useCases.map((item) => (
            <Box
              key={item.title}
              background="#FFFFFF"
              border={{
                color: "#E1E5E5",
                size: "1px",
              }}
              round="medium"
              overflow="hidden"
              gap="none"
            >
              <FullWidthImage
                src={item.image}
                height="210px"
                fit="cover"
              />

              <Box
                pad="medium"
                gap="small"
              >
                <Text
                  size="16px"
                  weight="bold"
                  color="#222222"
                >
                  {item.title}
                </Text>

                <SectionDescription>
                  {item.description}
                </SectionDescription>

                <Anchor
                  href={HPE_URL}
                  target="_blank"
                  label="Learn more"
                  color="#008567"
                  size="small"
                />
              </Box>
            </Box>
          ))}
        </Grid>
      </SectionContainer>

      {/* OPEN AGENT ECOSYSTEM */}

      <Box
        background="#F3F7F6"
        pad={isSmall ? "medium" : "large"}
        round="medium"
      >
        <Grid
          columns={columns}
          gap="large"
          align="center"
        >
          <Box gap="medium">
            <SectionTitle>
              The mesh is open to more possibilities
            </SectionTitle>

            <SectionDescription>
              GreenLake Intelligence supports standard AI
              protocols such as Model Context Protocol (MCP),
              enabling connections with other agents and devices.
            </SectionDescription>

            <SectionDescription>
              This enables ITSM systems, third-party
              infrastructure and technology partners to
              participate in connected IT operations.
            </SectionDescription>

            <Anchor
              href={HPE_URL}
              target="_blank"
              label="Explore GreenLake Intelligence"
              color="#008567"
              size="small"
            />
          </Box>

          <FullWidthImage
            src={INTELLIGENCE_IMAGE}
            height={isSmall ? "220px" : "300px"}
            fit="contain"
          />
        </Grid>
      </Box>

      {/* CHANNEL PARTNERS */}

      <SectionContainer>
        <SectionTitle>
          HPE channel partners benefit too
        </SectionTitle>

        <SectionDescription>
          GreenLake Intelligence creates opportunities for
          partners to deliver proactive optimization and
          intelligent operations. Its modular and extensible
          architecture also enables domain-specific agents,
          integrations and copilots.
        </SectionDescription>
      </SectionContainer>

      {/* RELATED RESOURCES */}

      <Box
        background="#F5F7F7"
        pad={isSmall ? "medium" : "large"}
        gap="medium"
        round="medium"
      >
        <SectionTitle>
          Related resources
        </SectionTitle>

        <Box gap="small">
          <Text
            size="16px"
            weight="bold"
            color="#222222"
          >
            HPE reimagines hybrid IT operations with
            GreenLake Intelligence
          </Text>

          <SectionDescription>
            Read the announcement about GreenLake Intelligence.
          </SectionDescription>

          <Anchor
            href="https://www.hpe.com/us/en/newsroom/press-release/2025/06/hpe-reimagines-hybrid-it-operations-with-greenlake-intelligence.html"
            target="_blank"
            label="Learn more"
            color="#008567"
            size="small"
          />
        </Box>

        <Box
          border={{
            side: "bottom",
            color: "#DDDDDD",
            size: "1px",
          }}
        />

        <Box gap="small">
          <Text
            size="16px"
            weight="bold"
            color="#222222"
          >
            GreenLake Intelligence: HPE's vision for
            AI-driven IT operations
          </Text>

          <SectionDescription>
            Explore the vision for agentic AI in enterprise IT.
          </SectionDescription>

          <Anchor
            href="https://www.hpe.com/us/en/newsroom/blog-post/2025/06/greenlake-intelligence-hpes-vision-for-ai-driven-it-operations.html"
            target="_blank"
            label="Learn more"
            color="#008567"
            size="small"
          />
        </Box>
      </Box>
    </Box>
    </PageLayout>
  );
};

export default GreenLakeIntelligence;
