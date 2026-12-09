
import {
  Box,
  Button,
  Heading,
  Text,
} from "grommet";

import {
  Cloud,
  Database,
  Server,
  Sun,
  Moon,
} from "grommet-icons";

import { useNavigate, useParams } from "react-router-dom";

interface Props {
  onLogout: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

const workspaceDetails: Record<
  string,
  { name: string; type: string; description: string }
> = {
  "service-registry": {
    name: "Service Registry Test (BE Integrated)",
    type: "Infrastructure",
    description: "Infrastructure services and resource management workspace.",
  },
  "data-hub": {
    name: "[UC] GLP Data Hub",
    type: "Hybrid Cloud",
    description: "Unified data services and cloud management workspace.",
  },
  "msp-coi": {
    name: "MSP COI Demo GLCP Pavo",
    type: "Private Cloud",
    description: "Private cloud and infrastructure services workspace.",
  },
  intelligence: {
    name: "GreenLake Intelligence Demo",
    type: "AI",
    description: "AI-powered insights and intelligent operations workspace.",
  },
  "enterprise-cloud": {
    name: "Enterprise Cloud Workspace",
    type: "Hybrid Cloud",
    description: "Enterprise hybrid cloud management workspace.",
  },
};

const GreenLakeWorkspaceDashboard = ({
  onLogout,
  darkMode,
  onToggleTheme,
}: Props) => {
  const navigate = useNavigate();
  const { workspaceId } = useParams();

  const workspace = workspaceId
    ? workspaceDetails[workspaceId]
    : undefined;

  if (!workspace) {
    return (
      <Box fill align="center" justify="center" pad="large" gap="medium">
        <Heading level={2}>Workspace not found</Heading>

        <Button
          label="Back to workspaces"
          primary
          onClick={() => navigate("/greenlake/workspaces")}
        />
      </Box>
    );
  }

  const metrics = [
    {
      label: "Services",
      value: "12",
      icon: <Cloud color="brand" size="large" />,
    },
    {
      label: "Resources",
      value: "48",
      icon: <Server color="brand" size="large" />,
    },
    {
      label: "Data sources",
      value: "08",
      icon: <Database color="brand" size="large" />,
    },
    {
      label: "Health status",
      value: "Healthy",
      icon: <Cloud color="status-ok" size="large" />,
    },
  ];

  return (
    <Box fill background="background">
      {/* Header */}
      <Box
        background="background-front"
        pad={{ horizontal: "large", vertical: "medium" }}
        direction="row"
        align="center"
        gap="small"
        border={{ side: "bottom", color: "border" }}
      >
        <Heading level={3} margin="none" color="brand">
          HPE
        </Heading>

        <Text weight="bold">GreenLake</Text>

        <Box flex="grow" />

        <Button
          label="All workspaces"
          plain
          onClick={() => navigate("/greenlake/workspaces")}
        />

        {/* HPE Theme Toggle */}
        <Button
          plain
          hoverIndicator
          icon={darkMode ? <Sun /> : <Moon />}
          onClick={onToggleTheme}
          a11yTitle={
            darkMode
              ? "Switch to light theme"
              : "Switch to dark theme"
          }
        />

        <Button
          label="Sign out"
          plain
          onClick={onLogout}
        />
      </Box>

      <Box pad={{ horizontal: "large", vertical: "large" }} gap="large">
        <Box gap="small">
          <Text size="xsmall" color="brand" weight="bold">
            WORKSPACE / {workspace.type.toUpperCase()}
          </Text>

          <Heading level={1} size="large" margin="none">
            {workspace.name}
          </Heading>

          <Text color="text-weak">
            {workspace.description}
          </Text>

          <Box direction="row" gap="small" wrap>
            <Button
              label="Back to workspaces"
              onClick={() => navigate("/greenlake/workspaces")}
            />
          </Box>
        </Box>

        <Box gap="medium">
          <Heading level={2} size="medium" margin="none">
            Workspace overview
          </Heading>

          <Box direction="row" wrap gap="medium">
            {metrics.map((metric) => (
              <Box
                key={metric.label}
                flex="grow"
                basis="200px"
                background="background-front"
                border={{ color: "border", size: "1px" }}
                round="small"
                pad="medium"
                gap="small"
              >
                {metric.icon}

                <Text size="small" color="text-weak">
                  {metric.label}
                </Text>

                <Heading level={2} size="large" margin="none">
                  {metric.value}
                </Heading>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          background="background-front"
          border={{ color: "border", size: "1px" }}
          round="small"
          pad="large"
          gap="small"
        >
          <Heading level={2} size="medium" margin="none">
            Welcome to your workspace
          </Heading>

          <Text size="small" color="text-weak">
            Your selected GreenLake workspace is ready. This demonstration
            dashboard provides sample service, resource, and health
            information to illustrate the workspace experience.
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default GreenLakeWorkspaceDashboard;
