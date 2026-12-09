
import { useState, type FormEvent } from "react";
import {
  Anchor,
  Box,
  Button,
  CheckBox,
  Heading,
  Spinner,
  Text,
  TextInput,
} from "grommet";
import PageLayout from "../components/PageLayout/PageLayout";

interface LoginProps {
  onLogin: (email: string, password: string) => Promise<boolean>;
  isSigningIn: boolean;
}

const Login = ({ onLogin, isSigningIn }: LoginProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [loginError, setLoginError] = useState("");

  const validate = () => {
    const newErrors = {
      email: "",
      password: "",
    };

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Minimum 8 characters required";
    }

    setErrors(newErrors);

    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginError("");

    if (!validate() || isSigningIn) return;

    try {
      const success = await onLogin(email.trim(), password);

      if (!success) {
        setLoginError("Invalid email or password. Please try again.");
      }
    } catch {
      setLoginError(
        "Unable to sign in right now. Please try again."
      );
    }
  };

  return (
    <PageLayout>
      <Box
        fill
        background="#F5F7F6"
        align="center"
        justify="between"
      >
        {/* Header */}
        <Box
          width="100%"
          background="white"
          pad={{ horizontal: "large", vertical: "medium" }}
          border={{ side: "bottom", color: "#E5E9E7" }}
          direction="row"
          align="center"
        >
          <Heading
            level={3}
            margin="none"
            color="#01A982"
            size="small"
          >
            HPE
          </Heading>

          <Text
            weight="bold"
            color="#202A2E"
            margin={{ left: "small" }}
          >
            GreenLake
          </Text>
        </Box>

        {/* Login Content */}
        <Box
          flex="grow"
          width="100%"
          align="center"
          justify="center"
          pad="medium"
        >
          <Box
            width="100%"
            style={{ maxWidth: "420px" }}
            background="white"
            pad="large"
            gap="medium"
            round="small"
            elevation="small"
          >
            <Box gap="xsmall">
              <Text
                size="xsmall"
                color="#01A982"
                weight="bold"
              >
                HPE GREENLAKE
              </Text>

              <Heading level={2} margin="none">
                Welcome back
              </Heading>

              <Text size="small" color="dark-3">
                Sign in to access your GreenLake workspace.
              </Text>
            </Box>

            <form onSubmit={handleSubmit}>
              <Box gap="medium">
                {/* Email */}
                <Box gap="xsmall">
                  <Text size="small" weight="bold">
                    Email address
                  </Text>

                  <TextInput
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    disabled={isSigningIn}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        email: "",
                      }));
                      setLoginError("");
                    }}
                  />

                  {errors.email && (
                    <Text size="xsmall" color="status-critical">
                      {errors.email}
                    </Text>
                  )}
                </Box>

                {/* Password */}
                <Box gap="xsmall">
                  <Text size="small" weight="bold">
                    Password
                  </Text>

                  <Box direction="row" align="center" gap="small">
                    <Box flex="grow">
                      <TextInput
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        disabled={isSigningIn}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          setErrors((prev) => ({
                            ...prev,
                            password: "",
                          }));
                          setLoginError("");
                        }}
                      />
                    </Box>

                    <Button
                      type="button"
                      label={showPassword ? "Hide" : "Show"}
                      plain
                      color="#007F60"
                      disabled={isSigningIn}
                      onClick={() => setShowPassword(!showPassword)}
                    />
                  </Box>

                  {errors.password && (
                    <Text size="xsmall" color="status-critical">
                      {errors.password}
                    </Text>
                  )}
                </Box>

                <CheckBox
                  checked={rememberMe}
                  disabled={isSigningIn}
                  onChange={(event) =>
                    setRememberMe(event.target.checked)
                  }
                  label="Remember me"
                />

                {loginError && (
                  <Box
                    background="#FFF0F0"
                    pad="small"
                    round="small"
                  >
                    <Text size="small" color="status-critical">
                      {loginError}
                    </Text>
                  </Box>
                )}

                {/* Sign-in Button */}
                <Button
                  type="submit"
                  primary
                  color="#01A982"
                  fill="horizontal"
                  disabled={isSigningIn}
                  icon={
                    isSigningIn ? (
                      <Spinner size="small" color="white" />
                    ) : undefined
                  }
                  label={isSigningIn ? "Signing in..." : "Sign in"}
                />

                {isSigningIn && (
                  <Box align="center" gap="xsmall">
                    <Text size="small" color="#007F60" weight="bold">
                      Preparing your GreenLake workspace
                    </Text>
                    <Text size="xsmall" color="dark-3">
                      Please wait while we sign you in.
                    </Text>
                  </Box>
                )}

                <Box align="center">
                  <Text size="small" color="dark-3">
                    Need help signing in?{" "}
                    <Anchor
                      label="Contact administrator"
                      href="mailto:admin@hpe.com"
                      color="#007F60"
                    />
                  </Text>
                </Box>
              </Box>
            </form>
          </Box>
        </Box>

        {/* Footer */}
        <Box
          width="100%"
          background="white"
          pad="medium"
          align="center"
          border={{ side: "top", color: "#E5E9E7" }}
        >
          <Text size="xsmall" color="dark-3">
            © 2026 Hewlett Packard Enterprise. All rights reserved.
          </Text>
        </Box>
      </Box>
    </PageLayout>
  );
};

export default Login;
