
import { useState, type FormEvent } from "react";
import {
  Anchor,
  Box,
  Button,
  Heading,
  Spinner,
  Text,
  TextInput,
} from "grommet";
import { useNavigate } from "react-router-dom";

interface Props {
  onLogin: (email: string, password: string) => Promise<boolean>;
  isSigningIn: boolean;
}

const GreenLakeDemoLogin = ({ onLogin, isSigningIn }: Props) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@hpe.com");
  const [password, setPassword] = useState("GreenLake@123");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email address and password.");
      return;
    }

    const success = await onLogin(email, password);

    if (success) {
      navigate("/greenlake/workspaces", { replace: true });
    } else {
      setError("Invalid demo credentials. Please try again.");
    }
  };

  return (
    <Box fill background="#F5F7F6" justify="between">
      <Box
        background="white"
        pad={{ horizontal: "large", vertical: "medium" }}
        border={{ side: "bottom", color: "border" }}
        direction="row"
        align="center"
        gap="small"
      >
        <Heading level={3} margin="none" color="brand">
          HPE
        </Heading>
        <Text weight="bold">GreenLake</Text>
        <Box flex="grow" />
        <Anchor
          href="https://www.hpe.com/in/en/greenlake.html"
          target="_blank"
          rel="noreferrer"
          label="About GreenLake"
        />
      </Box>

      <Box flex="grow" align="center" justify="center" pad="medium">
        <Box
          width="100%"
          style={{ maxWidth: "440px" }}
          background="white"
          pad="large"
          round="small"
          elevation="small"
          gap="medium"
        >
          <Box gap="small">
            <Text color="brand" size="xsmall" weight="bold">
              HPE GREENLAKE PLATFORM
            </Text>
            <Heading level={2} margin="none">
              Sign in to GreenLake
            </Heading>
            <Text color="dark-3" size="small">
              Sign in to access your organizations, workspaces,
              and cloud services.
            </Text>
          </Box>

          <form onSubmit={handleSubmit}>
            <Box gap="medium">
              <Box gap="xsmall">
                <Text weight="bold" size="small">
                  Email address
                </Text>
                <TextInput
                  type="email"
                  value={email}
                  placeholder="name@company.com"
                  disabled={isSigningIn}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </Box>

              <Box gap="xsmall">
                <Text weight="bold" size="small">
                  Password
                </Text>
                <Box direction="row" align="center" gap="small">
                  <Box flex="grow">
                    <TextInput
                      type={showPassword ? "text" : "password"}
                      value={password}
                      disabled={isSigningIn}
                      onChange={(event) => setPassword(event.target.value)}
                    />
                  </Box>
                  <Button
                    type="button"
                    plain
                    label={showPassword ? "Hide" : "Show"}
                    onClick={() => setShowPassword((value) => !value)}
                  />
                </Box>
              </Box>

              {error && (
                <Box background="status-critical" pad="small" round="small">
                  <Text color="white" size="small">{error}</Text>
                </Box>
              )}

              <Button
                type="submit"
                primary
                fill="horizontal"
                disabled={isSigningIn}
                icon={isSigningIn ? <Spinner size="small" /> : undefined}
                label={isSigningIn ? "Signing in..." : "Sign in"}
              />
            </Box>
          </form>

          <Box background="background-back" pad="small" round="small" gap="xsmall">
            <Text size="xsmall" weight="bold" color="brand">
              DEMO CREDENTIALS
            </Text>
            <Text size="small">Email: admin@hpe.com</Text>
            <Text size="small">Password: GreenLake@123</Text>
          </Box>
        </Box>
      </Box>

      <Box
        background="white"
        pad="medium"
        align="center"
        border={{ side: "top", color: "border" }}
      >
        <Text size="xsmall" color="dark-3">
          Demo environment · HPE GreenLake experience
        </Text>
      </Box>
    </Box>
  );
};

export default GreenLakeDemoLogin;
