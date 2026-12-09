
import { Box, Button, Heading, Text } from "grommet";
import {
  CircleInformation,
  Search,
  StatusCritical,
} from "grommet-icons";

export type EmptyStateType = "empty" | "search" | "error";

interface EmptyStateProps {
  title: string;
  description: string;
  type?: EmptyStateType;
  actionLabel?: string;
  onAction?: () => void;
}

const EmptyState = ({
  title,
  description,
  type = "empty",
  actionLabel,
  onAction,
}: EmptyStateProps) => {
  const icons = {
    empty: <CircleInformation size="large" color="text-weak" />,
    search: <Search size="large" color="text-weak" />,
    error: <StatusCritical size="large" color="status-critical" />,
  };

  return (
    <Box
      width="100%"
      align="center"
      justify="center"
      pad="large"
      gap="small"
    >
      {icons[type]}

      <Heading level={3} size="small" margin="none">
        {title}
      </Heading>

      <Text
        size="small"
        color="text-weak"
        textAlign="center"
      >
        {description}
      </Text>

      {actionLabel && onAction && (
        <Button
          label={actionLabel}
          primary
          size="small"
          onClick={onAction}
        />
      )}
    </Box>
  );
};

export default EmptyState;
