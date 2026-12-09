
import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Heading,
  Select,
  Text,
  TextInput,
} from "grommet";
import {
  Cloud,
  Database,
  Search,
  Server,
  ShieldSecurity,
  Sun,
  Moon,
} from "grommet-icons";
import { useNavigate } from "react-router-dom";

interface Props {
  onLogout: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

const workspaces = [
  {
    id: "service-registry",
    name: "Service Registry Test (BE Integrated)",
    type: "Infrastructure",
    description:
      "Manage and monitor registered infrastructure services and resources.",
    updated: "Recently accessed",
    icon: <Server color="brand" size="xlarge" />,
  },
  {
    id: "data-hub",
    name: "[UC] GLP Data Hub",
    type: "Hybrid Cloud",
    description:
      "Explore unified data services and cloud data management capabilities.",
    updated: "Recently accessed",
    icon: <Database color="brand" size="xlarge" />,
  },
  {
    id: "msp-coi",
    name: "MSP COI Demo GLCP Pavo",
    type: "Private Cloud",
    description:
      "Explore private cloud services and infrastructure management.",
    updated: "Accessed yesterday",
    icon: <Cloud color="brand" size="xlarge" />,
  },
  {
    id: "intelligence",
    name: "GreenLake Intelligence Demo",
    type: "AI",
    description:
      "Explore intelligent operations, insights, and AI-powered management.",
    updated: "Accessed recently",
    icon: <ShieldSecurity color="brand" size="xlarge" />,
  },
  {
    id: "enterprise-cloud",
    name: "Enterprise Cloud Workspace",
    type: "Hybrid Cloud",
    description:
      "A demonstration workspace for enterprise hybrid cloud operations.",
    updated: "Accessed last week",
    icon: <Cloud color="brand" size="xlarge" />,
  },
];

const workspaceTypes = [
  "All",
  "Infrastructure",
  "Hybrid Cloud",
  "Private Cloud",
  "AI",
];

const GreenLakeWorkspaces = ({
  onLogout,
  darkMode,
  onToggleTheme,
}: Props) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [workspaceType, setWorkspaceType] = useState("All");
  const [sortBy, setSortBy] = useState("Recent");

  const filteredWorkspaces = useMemo(() => {
    const result = workspaces.filter((workspace) => {
      const matchesSearch = workspace.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesType =
        workspaceType === "All" || workspace.type === workspaceType;

      return matchesSearch && matchesType;
    });

    if (sortBy === "Name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [search, workspaceType, sortBy]);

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

        <Text size="small" color="text-weak">
          Demo Administrator
        </Text>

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

      <Box
        pad={{ horizontal: "large", vertical: "large" }}
        gap="medium"
        width="100%"
      >
        <Box gap="xsmall">
          <Text size="xsmall" color="brand" weight="bold">
            GREENLAKE PLATFORM
          </Text>

          <Heading level={1} size="large" margin="none">
            Welcome to GreenLake
          </Heading>

          <Text color="text-weak">
            Select a workspace to access its services and resources.
          </Text>
        </Box>

        {/* Search and filters */}
        <Box
          direction="row"
          wrap
          gap="medium"
          align="end"
          background="background-front"
          pad="medium"
          round="small"
          border={{ color: "border", size: "1px" }}
        >
          <Box flex="grow" basis="250px" gap="xsmall">
            <Text size="small" weight="bold">
              Search workspaces
            </Text>

            <TextInput
              icon={<Search />}
              value={search}
              placeholder="Search by workspace name"
              onChange={(event) => setSearch(event.target.value)}
            />
          </Box>

          <Box flex="grow" basis="180px" gap="xsmall">
            <Text size="small" weight="bold">
              Workspace type
            </Text>

            <Select
              options={workspaceTypes}
              value={workspaceType}
              onChange={({ option }) => setWorkspaceType(option)}
            />
          </Box>

          <Box flex="grow" basis="150px" gap="xsmall">
            <Text size="small" weight="bold">
              Sort by
            </Text>

            <Select
              options={["Recent", "Name"]}
              value={sortBy}
              onChange={({ option }) => setSortBy(option)}
            />
          </Box>
        </Box>

        {/* Workspace count */}
        <Box direction="row" align="center" justify="between">
          <Heading level={2} size="medium" margin="none">
            Your workspaces
          </Heading>

          <Text size="small" color="text-weak">
            {filteredWorkspaces.length} workspaces
          </Text>
        </Box>

        {/* Workspace cards */}
        {filteredWorkspaces.length > 0 ? (
          <Box direction="row" wrap gap="medium">
            {filteredWorkspaces.map((workspace) => (
              <Box
                key={workspace.id}
                flex="grow"
                basis="280px"
                background="background-front"
                border={{ color: "border", size: "1px" }}
                round="small"
                pad="medium"
                gap="medium"
              >
                <Box direction="row" align="center" justify="between">
                  {workspace.icon}

                  <Text
                    size="xsmall"
                    color="brand"
                    weight="bold"
                  >
                    {workspace.type.toUpperCase()}
                  </Text>
                </Box>

                <Box gap="xsmall" flex="grow">
                  <Heading level={3} size="medium" margin="none">
                    {workspace.name}
                  </Heading>

                  <Text size="small" color="text-weak">
                    {workspace.description}
                  </Text>
                </Box>

                <Text size="xsmall" color="text-weak">
                  {workspace.updated}
                </Text>

                <Button
                  primary
                  label="Launch"
                  fill="horizontal"
                  onClick={() =>
                    navigate(`/greenlake/workspace/${workspace.id}`)
                  }
                />
              </Box>
            ))}
          </Box>
        ) : (
          <Box
            align="center"
            pad="xlarge"
            background="background-front"
            round="small"
            gap="small"
          >
            <Search size="large" color="text-weak" />

            <Heading level={3} size="medium" margin="none">
              No workspaces found
            </Heading>

            <Text color="text-weak" size="small">
              Try changing your search or workspace type filter.
            </Text>

            <Button
              label="Clear filters"
              onClick={() => {
                setSearch("");
                setWorkspaceType("All");
                setSortBy("Recent");
              }}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default GreenLakeWorkspaces;
