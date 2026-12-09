
import {
  Box,
  Button,
  Text,
  Menu,
  ResponsiveContext,
} from "grommet";

import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Sun, Moon } from "grommet-icons";

interface HeaderProps {
  onLogout: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

const navigationItems = [
  { label: "Home", path: "/" },
  { label: "Solutions", path: "/solutions" },
  { label: "Overview", path: "/overview" },
  { label: "Intelligence", path: "/services/intelligence" },
  { label: "Devices", path: "/devices/onboarding" },
];

function Header({
  onLogout,
  darkMode,
  onToggleTheme,
}: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const size = useContext(ResponsiveContext);

  const isMobile = size === "small";

  const isActive = (path: string) =>
    location.pathname === path ||
    (path !== "/" && location.pathname.startsWith(path + "/"));

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const mobileItems = [
    ...navigationItems.map((item) => ({
      label: item.label,
      onClick: () => navigate(item.path),
    })),
    {
      label: "Launch GreenLake",
      onClick: () => navigate("/greenlake/login"),
    },
    {
      label: "Contact Sales",
      onClick: () => scrollToSection("contact"),
    },
    {
      label: "Logout",
      onClick: onLogout,
    },
  ];

  return (
    <Box
      as="header"
      width="100%"
      background="background"
      elevation="small"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Box
        direction="row"
        align="center"
        justify="between"
        width="100%"
        height="72px"
        pad={{ horizontal: "medium" }}
        gap="medium"
      >
        {/* GreenLake Branding */}
        <Button
          plain
          onClick={() => navigate("/")}
          a11yTitle="Go to GreenLake home"
        >
          <Box direction="row" align="center" gap="xsmall">
            <Text
              weight="bold"
              size="xlarge"
              color="brand"
            >
              GreenLake
            </Text>

            <Text size="small" weight="bold">
              by HPE
            </Text>
          </Box>
        </Button>

        {/* Desktop Navigation */}
        {!isMobile && (
          <Box
            direction="row"
            align="center"
            justify="center"
            gap="small"
            flex="grow"
          >
            {navigationItems.map((item) => {
              const active = isActive(item.path);

              return (
                <Button
                  key={item.path}
                  label={item.label}
                  size="small"
                  onClick={() => navigate(item.path)}
                  color={active ? "brand" : "text"}
                  active={active}
                />
              );
            })}
          </Box>
        )}

        {/* Right Actions */}
        <Box
          direction="row"
          align="center"
          gap="small"
          flex={false}
        >
          <Button
            plain
            hoverIndicator
            icon={darkMode ? <Sun /> : <Moon />}
            onClick={onToggleTheme}
            tip={
              darkMode
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            a11yTitle={
              darkMode
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
          />

          {isMobile ? (
            <Menu
              label="Menu"
              items={mobileItems}
            />
          ) : (
            <>
              <Button
                label="Logout"
                size="small"
                onClick={onLogout}
              />

              <Button
                label="Launch GreenLake"
                size="small"
                primary
                color="brand"
                onClick={() =>
                  navigate("/greenlake/login")
                }
              />

              <Button
                label="Contact Sales"
                size="small"
                onClick={() => scrollToSection("contact")}
              />
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default Header;
