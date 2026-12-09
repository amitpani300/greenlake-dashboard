
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  DataTable,
  FormField,
  Heading,
  Text,
  TextInput,
  Select,
  Wizard,
  Tag,
  Spinner,
  Layer,
} from "grommet";

import {
  CircleInformation,
  Add,
  Search,
  Edit,
  Trash,
} from "grommet-icons";

import { useNotification } from "../components/Notification/useNotification";

import {
  getDevices,
  registerDevice,
  updateDevice,
  deleteDevice,
} from "../services/deviceService";

import type {
  DeviceFormData,
  RegisteredDevice,
} from "../types/device";

const initialFormData: DeviceFormData = {
  deviceName: "",
  serialNumber: "",
  deviceType: "",
  secondaryIdentifier: "",
  location: "",
  connectionType: "",
  managementIp: "",
  environment: "",
};

const deviceTypes = ["Compute", "Storage", "Networking"];

const connectionTypes = [
  "Ethernet",
  "Wi-Fi",
  "Fibre Channel",
];

const environments = [
  "Production",
  "Development",
  "Testing",
];

const serialNumberPattern = /^[A-Za-z0-9-]{6,30}$/;
const identifierPattern = /^[A-Za-z0-9-]{3,50}$/;
const macAddressPattern = /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/;
const deviceNamePattern = /^[A-Za-z0-9][A-Za-z0-9 ._-]{1,79}$/;
const locationPattern = /^[A-Za-z0-9][A-Za-z0-9 ,._-]{1,99}$/;

const ipv4Pattern =
  /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

const getIdentifierLabel = (deviceType: string) => {
  switch (deviceType) {
    case "Compute":
      return "Product ID";
    case "Networking":
      return "MAC address";
    case "Storage":
      return "Subscription key / service identifier";
    default:
      return "Device identifier";
  }
};

const getIdentifierHelp = (deviceType: string) => {
  switch (deviceType) {
    case "Compute":
      return "Enter the product ID associated with the device.";
    case "Networking":
      return "Enter the device MAC address.";
    case "Storage":
      return "Enter the service identifier if required by your storage service.";
    default:
      return "Select a device category to see the required identifier.";
  }
};

const DeviceOnboarding = () => {
  const [formData, setFormData] =
    useState<DeviceFormData>(initialFormData);

  const [showWizard, setShowWizard] = useState(true);
  const [searchText, setSearchText] = useState("");

  const [devices, setDevices] = useState<RegisteredDevice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  const editFormRef = useRef<HTMLDivElement>(null);

  const [deviceToDelete, setDeviceToDelete] =
    useState<RegisteredDevice | null>(null);

  const [editingDeviceId, setEditingDeviceId] =
    useState<string | null>(null);

  const { showNotification } = useNotification();

  // Inline validation

  const deviceNameError =
    formData.deviceName &&
    !deviceNamePattern.test(formData.deviceName)
      ? "Use 2–80 letters, numbers, spaces, periods, underscores, or hyphens."
      : "";

  const serialNumberError =
    formData.serialNumber &&
    !serialNumberPattern.test(formData.serialNumber.trim())
      ? "Use 6–30 letters, numbers, or hyphens."
      : "";

  const secondaryIdentifierError =
    formData.secondaryIdentifier &&
    formData.deviceType === "Networking" &&
    !macAddressPattern.test(formData.secondaryIdentifier)
      ? "Enter a valid MAC address (e.g. 00:1A:2B:3C:4D:5E)."
      : formData.secondaryIdentifier &&
          formData.deviceType === "Compute" &&
          !identifierPattern.test(formData.secondaryIdentifier)
        ? "Use 3–50 letters, numbers, or hyphens for the product ID."
        : "";

  const locationError =
    formData.location &&
    !locationPattern.test(formData.location)
      ? "Use 2–100 letters, numbers, spaces, or these characters: , . _ -"
      : "";

  const managementIpError =
    formData.managementIp &&
    !ipv4Pattern.test(formData.managementIp)
      ? "Enter a valid IPv4 address."
      : "";

  // Load devices

  const loadDevices = useCallback(async () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const response = await getDevices();
      setDevices(response);
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Unable to load devices."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadDevices();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadDevices]);

  // Scroll to edit form

  useEffect(() => {
    if (showWizard && editingDeviceId && editFormRef.current) {
      editFormRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showWizard, editingDeviceId]);

  // Reset form

  const resetForm = () => {
    setFormData(initialFormData);
    setEditingDeviceId(null);
  };

  // Validate before saving

  const validateDevice = (value: DeviceFormData): boolean => {
    if (!value.deviceType) {
      showNotification({
        title: "Device category required",
        message: "Please select a device category.",
        status: "warning",
      });
      return false;
    }

    if (!value.serialNumber?.trim()) {
      showNotification({
        title: "Serial number required",
        message: "Please enter the device serial number.",
        status: "warning",
      });
      return false;
    }

    if (!serialNumberPattern.test(value.serialNumber.trim())) {
      showNotification({
        title: "Invalid serial number",
        message: "Use 6–30 letters, numbers, or hyphens.",
        status: "warning",
      });
      return false;
    }

    if (
      value.deviceName &&
      !deviceNamePattern.test(value.deviceName)
    ) {
      showNotification({
        title: "Invalid device label",
        message: "Please enter a valid device label.",
        status: "warning",
      });
      return false;
    }

    if (
      value.deviceType === "Compute" &&
      !identifierPattern.test(value.secondaryIdentifier)
    ) {
      showNotification({
        title: "Invalid product ID",
        message: "Use 3–50 letters, numbers, or hyphens.",
        status: "warning",
      });
      return false;
    }

    if (
      value.deviceType === "Networking" &&
      !macAddressPattern.test(value.secondaryIdentifier)
    ) {
      showNotification({
        title: "Invalid MAC address",
        message: "Enter a valid MAC address.",
        status: "warning",
      });
      return false;
    }

    if (
      value.deviceType === "Storage" &&
      value.secondaryIdentifier &&
      !identifierPattern.test(value.secondaryIdentifier)
    ) {
      showNotification({
        title: "Invalid service identifier",
        message: "Use 3–50 letters, numbers, or hyphens.",
        status: "warning",
      });
      return false;
    }

    if (
      value.location &&
      !locationPattern.test(value.location)
    ) {
      showNotification({
        title: "Invalid device location",
        message: "Please enter a valid device location.",
        status: "warning",
      });
      return false;
    }

    if (
      value.managementIp &&
      !ipv4Pattern.test(value.managementIp)
    ) {
      showNotification({
        title: "Invalid management IP",
        message: "Please enter a valid IPv4 address.",
        status: "warning",
      });
      return false;
    }

    return true;
  };

  // Register or update device

  const handleRegisterDevice = async (value: DeviceFormData) => {
    if (isSaving) return;

    const payload: DeviceFormData = {
      ...value,
      serialNumber: value.serialNumber.trim(),
      deviceName: value.deviceName.trim(),
      secondaryIdentifier: value.secondaryIdentifier.trim(),
      location: value.location.trim(),
      managementIp: value.managementIp.trim(),
    };

    if (!validateDevice(payload)) return;

    setIsSaving(true);

    try {
      const wasEditing = Boolean(editingDeviceId);

      let savedDevice: RegisteredDevice;

      if (editingDeviceId) {
        savedDevice = await updateDevice(
          editingDeviceId,
          payload
        );

        setDevices((previousDevices) =>
          previousDevices.map((device) =>
            device.id === editingDeviceId
              ? savedDevice
              : device
          )
        );
      } else {
        savedDevice = await registerDevice(payload);

        setDevices((previousDevices) => [
          ...previousDevices,
          savedDevice,
        ]);
      }

      resetForm();
      setShowWizard(false);

      showNotification({
        title: wasEditing
          ? "Device updated successfully"
          : "Device registered successfully",
        message: `${payload.deviceName || payload.serialNumber} has been saved successfully.`,
        status: "normal",
      });
    } catch (error) {
      showNotification({
        title: editingDeviceId
          ? "Unable to update device"
          : "Unable to register device",
        message:
          error instanceof Error
            ? error.message
            : "Please try again.",
        status: "warning",
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Edit device

  const handleEditDevice = (device: RegisteredDevice) => {
    setEditingDeviceId(device.id);

    setFormData({
      deviceName: device.deviceName || "",
      serialNumber: device.serialNumber || "",
      deviceType: device.deviceType || "",
      secondaryIdentifier: device.secondaryIdentifier || "",
      location: device.location || "",
      connectionType: device.connectionType || "",
      managementIp: device.managementIp || "",
      environment: device.environment || "",
    });

    setShowWizard(true);
  };

  // Delete device

  const handleDeleteDevice = async () => {
    if (!deviceToDelete) return;

    const deletingDevice = deviceToDelete;

    try {
      await deleteDevice(deletingDevice.id);

      setDevices((previousDevices) =>
        previousDevices.filter(
          (device) => device.id !== deletingDevice.id
        )
      );

      setDeviceToDelete(null);

      showNotification({
        title: "Device deleted successfully",
        message: `${deletingDevice.deviceName || deletingDevice.serialNumber} has been removed from inventory.`,
        status: "normal",
      });
    } catch (error) {
      showNotification({
        title: "Unable to delete device",
        message:
          error instanceof Error
            ? error.message
            : "Please try again.",
        status: "warning",
      });
    }
  };

  // Wizard steps

  const steps = [
    {
      id: "device-details",
      title: "Device details",
      description: "Enter the basic information about your device.",
      render: () => (
        <Box gap="medium">
          <Box gap="xsmall">
            <Heading level={3} size="small">
              Device information
            </Heading>
            <Text size="small" color="text-weak">
              Select the device category and provide its
              identification and location details.
            </Text>
          </Box>

          <FormField
            name="deviceType"
            label="Device category"
            required
          >
            <Select
              name="deviceType"
              placeholder="Select device category"
              options={deviceTypes}
            />
          </FormField>

          <FormField
            name="deviceName"
            label="Device label"
            help="Optional. Enter a friendly name to identify this device."
          >
            <TextInput
              name="deviceName"
              placeholder="e.g. Production Compute Server"
            />
          </FormField>

          {deviceNameError && (
            <Text color="status-critical" size="xsmall">
              {deviceNameError}
            </Text>
          )}

          <FormField
            name="serialNumber"
            label="Serial number"
            required
          >
            <TextInput
              name="serialNumber"
              placeholder="Enter device serial number"
            />
          </FormField>

          {serialNumberError && (
            <Text color="status-critical" size="xsmall">
              {serialNumberError}
            </Text>
          )}

          {formData.deviceType && (
            <FormField
              name="secondaryIdentifier"
              label={getIdentifierLabel(formData.deviceType)}
              required={formData.deviceType !== "Storage"}
              help={getIdentifierHelp(formData.deviceType)}
            >
              <TextInput
                name="secondaryIdentifier"
                placeholder={
                  formData.deviceType === "Networking"
                    ? "e.g. 00:1A:2B:3C:4D:5E"
                    : formData.deviceType === "Compute"
                      ? "Enter product ID"
                      : "Enter service identifier if required"
                }
              />
            </FormField>
          )}

          {secondaryIdentifierError && (
            <Text color="status-critical" size="xsmall">
              {secondaryIdentifierError}
            </Text>
          )}

          <FormField
            name="location"
            label="Device location"
            help="Optional. Add a site, data center, or physical location."
          >
            <TextInput
              name="location"
              placeholder="e.g. Hyderabad Data Center"
            />
          </FormField>

          {locationError && (
            <Text color="status-critical" size="xsmall">
              {locationError}
            </Text>
          )}

          <Box
            direction="row"
            align="start"
            gap="small"
            pad="medium"
            background="background-back"
            round="small"
          >
            <CircleInformation color="brand" />
            <Text size="small">
              Device identification requirements depend on the
              device category and HPE GreenLake service.
            </Text>
          </Box>
        </Box>
      ),
    },

    {
      id: "connectivity",
      title: "Connectivity & configuration",
      description: "Provide connectivity and deployment information.",
      render: () => (
        <Box gap="medium">
          <Box gap="xsmall">
            <Heading level={3} size="small">
              Connectivity settings
            </Heading>
            <Text size="small" color="text-weak">
              Add the network and deployment information for
              your infrastructure device.
            </Text>
          </Box>

          <FormField
            name="connectionType"
            label="Connection type"
          >
            <Select
              name="connectionType"
              placeholder="Select connection type"
              options={connectionTypes}
            />
          </FormField>

          <FormField
            name="managementIp"
            label="Management IP address"
            help="Optional. Enter a valid IPv4 address if available."
          >
            <TextInput
              name="managementIp"
              placeholder="e.g. 192.168.1.100"
            />
          </FormField>

          {managementIpError && (
            <Text color="status-critical" size="xsmall">
              {managementIpError}
            </Text>
          )}

          <FormField
            name="environment"
            label="Deployment environment"
          >
            <Select
              name="environment"
              placeholder="Select environment"
              options={environments}
            />
          </FormField>

          <Box
            direction="row"
            align="start"
            gap="small"
            pad="medium"
            background="background-back"
            round="small"
          >
            <CircleInformation color="brand" />
            <Text size="small">
              These connectivity details are optional inventory
              information. Saving this form does not verify
              network reachability or connect the device to
              HPE GreenLake.
            </Text>
          </Box>
        </Box>
      ),
    },

    {
      id: "review",
      title: "Review & register",
      description: "Verify your information before saving.",
      render: () => (
        <Box gap="medium">
          <Box gap="xsmall">
            <Heading level={3} size="small">
              Review device information
            </Heading>
            <Text size="small" color="text-weak">
              Verify the details entered in the previous steps.
            </Text>
          </Box>

          <Box
            border={{ color: "border", size: "1px" }}
            round="small"
            pad="medium"
            gap="small"
          >
            <Heading level={4} size="small">
              Device details
            </Heading>

            <ReviewItem label="Device category" value={formData.deviceType} />
            <ReviewItem label="Device label" value={formData.deviceName} />
            <ReviewItem label="Serial number" value={formData.serialNumber} />
            <ReviewItem
              label={getIdentifierLabel(formData.deviceType)}
              value={formData.secondaryIdentifier}
            />
            <ReviewItem label="Device location" value={formData.location} />

            <Box
              border={{
                side: "bottom",
                color: "border",
              }}
              margin={{ vertical: "small" }}
            />

            <Heading level={4} size="small">
              Connectivity & configuration
            </Heading>

            <ReviewItem label="Connection type" value={formData.connectionType} />
            <ReviewItem label="Management IP" value={formData.managementIp} />
            <ReviewItem
              label="Deployment environment"
              value={formData.environment}
            />
          </Box>

          <Box
            background="background-back"
            pad="medium"
            round="small"
            gap="xsmall"
          >
            <Text weight="bold" size="small">
              Ready to save?
            </Text>
            <Text size="small">
              Complete registration to submit this device to the
              HPE GreenLake demonstration inventory API.
            </Text>
          </Box>
        </Box>
      ),
    },
  ];

  // Search devices

  const filteredDevices = devices.filter((device) => {
    const search = searchText.toLowerCase();

    return (
      (device.deviceName || "").toLowerCase().includes(search) ||
      (device.serialNumber || "").toLowerCase().includes(search) ||
      (device.deviceType || "").toLowerCase().includes(search) ||
      (device.secondaryIdentifier || "").toLowerCase().includes(search) ||
      (device.location || "").toLowerCase().includes(search) ||
      (device.managementIp || "").toLowerCase().includes(search) ||
      (device.environment || "").toLowerCase().includes(search)
    );
  });

  return (
    <Box fill="horizontal" gap="medium" pad="medium">

      {/* Page header */}

      <Box
        direction="row"
        align="center"
        justify="between"
        wrap
        gap="small"
      >
        <Box gap="xsmall">
          <Heading level={2} size="medium">
            Device onboarding
          </Heading>
          <Text color="text-weak" size="small">
            Add and organize HPE compute, storage, and networking
            devices for your infrastructure inventory.
          </Text>
        </Box>

        <Button
          label="Add device"
          icon={<Add />}
          primary
          size="small"
          onClick={() => {
            resetForm();
            setShowWizard(true);
          }}
        />
      </Box>

      {/* Information banner */}

      <Box
        direction="row"
        align="start"
        gap="small"
        pad="medium"
        background="background-back"
        round="small"
      >
        <CircleInformation color="brand" />
        <Box flex="grow" gap="xxsmall">
          <Text weight="bold" size="small">
            Device inventory
          </Text>
          <Text color="text-weak" size="small">
            This page uses a development-only Mirage JS mock API to
            retrieve and register demo devices. It does not connect to
            a live HPE GreenLake workspace or verify device connectivity.
          </Text>
        </Box>
      </Box>

      {/* Registration wizard */}

      {showWizard && (
        <Box
          ref={editFormRef}
          width="100%"
          fill="horizontal"
          background="background-front"
          border={{ color: "border", size: "1px" }}
          round="medium"
          pad="medium"
          gap="medium"
        >
          <Wizard
            id="device-onboarding-wizard"
            title={
              editingDeviceId
                ? "Edit device"
                : "Device registration"
            }
            aria-label="Device onboarding"
            steps={steps}
            value={formData}
            onChange={({ value }) =>
              setFormData(value as DeviceFormData)
            }
            onComplete={({ value }) =>
              handleRegisterDevice(value as DeviceFormData)
            }
            onCancel={() => {
              resetForm();
              setShowWizard(false);
            }}
            showProgress="horizontal"
            clickableSteps={false}
            form
            scrollToTop
            messages={{
              previous: "Back",
              next: "Next",
              complete: editingDeviceId
                ? "Update device"
                : "Save device",
              cancel: "Cancel",
              validationError:
                "Please correct the errors before continuing.",
            }}
          />
        </Box>
      )}

      {/* Device inventory */}

      <Box
        background="background-front"
        border={{ color: "border", size: "1px" }}
        round="small"
        pad="medium"
        gap="medium"
      >
        <Box
          direction="row"
          align="center"
          justify="between"
          wrap
          gap="small"
        >
          <Box gap="xsmall">
            <Heading level={3} size="small">
              Device inventory
            </Heading>
            <Text color="text-weak" size="small">
              View devices returned by the HPE GreenLake demonstration API.
            </Text>
          </Box>

          <Tag
            value={`${devices.length} devices`}
            size="small"
            name="Device count"
            background="background-back"
          />
        </Box>

        {/* Search */}

        <Box width="medium">
          <TextInput
            placeholder="Search devices..."
            value={searchText}
            onChange={(event) =>
              setSearchText(event.target.value)
            }
            icon={<Search />}
          />
        </Box>

        {/* Device table */}

        {isLoading ? (
          <Box
            align="center"
            justify="center"
            pad="large"
            gap="small"
          >
            <Spinner size="medium" />
            <Text size="small" color="text-weak">
              Loading device inventory...
            </Text>
          </Box>
        ) : loadError ? (
          <Box
            align="center"
            justify="center"
            pad="large"
            gap="small"
          >
            <CircleInformation
              color="status-critical"
              size="large"
            />
            <Heading level={4} size="small">
              Unable to load device inventory
            </Heading>
            <Text
              color="text-weak"
              size="small"
              textAlign="center"
            >
              {loadError}
            </Text>
            <Button
              label="Try again"
              size="small"
              onClick={() => void loadDevices()}
            />
          </Box>
        ) : devices.length > 0 ? (
          filteredDevices.length > 0 ? (
            <Box overflow="auto">
              <DataTable
                columns={[
                  {
                    property: "deviceName",
                    header: "Device label",
                    primary: true,
                    render: (device: RegisteredDevice) =>
                      device.deviceName || device.serialNumber,
                  },
                  {
                    property: "deviceType",
                    header: "Category",
                  },
                  {
                    property: "serialNumber",
                    header: "Serial number",
                  },
                  {
                    property: "secondaryIdentifier",
                    header: "Device identifier",
                    render: (device: RegisteredDevice) =>
                      device.secondaryIdentifier || "-",
                  },
                  {
                    property: "location",
                    header: "Location",
                    render: (device: RegisteredDevice) =>
                      device.location || "-",
                  },
                  {
                    property: "connectionType",
                    header: "Connection",
                    render: (device: RegisteredDevice) =>
                      device.connectionType || "-",
                  },
                  {
                    property: "managementIp",
                    header: "Management IP",
                    render: (device: RegisteredDevice) =>
                      device.managementIp || "-",
                  },
                  {
                    property: "environment",
                    header: "Environment",
                    render: (device: RegisteredDevice) =>
                      device.environment || "-",
                  },
                  {
                    property: "status",
                    header: "Status",
                    render: (device: RegisteredDevice) => {
                      const status = (
                        device.status || ""
                      ).trim().toLowerCase();

                      const statusBackground =
                        status === "active" ||
                        status === "connected" ||
                        status === "success" ||
                        status === "registered"
                          ? "status-ok"
                          : status === "pending" ||
                              status === "queued"
                            ? "status-warning"
                            : status === "failed" ||
                                status === "error"
                              ? "status-critical"
                              : status === "in progress" ||
                                  status === "processing"
                                ? "status-info"
                                : "background-back";

                      return (
                        <Tag
                          value={device.status || "Unknown"}
                          size="small"
                          background={statusBackground}
                        />
                      );
                    },
                  },
                  {
                    property: "registeredOn",
                    header: "Date added",
                  },
                  {
                    property: "actions",
                    header: "Actions",
                    sortable: false,
                    render: (device: RegisteredDevice) => (
                      <Box
                        direction="row"
                        gap="small"
                        align="center"
                      >
                        <Button
                          icon={<Edit size="small" />}
                          size="small"
                          plain
                          onClick={() =>
                            handleEditDevice(device)
                          }
                        />

                        <Button
                          icon={<Trash size="small" />}
                          size="small"
                          plain
                          hoverIndicator
                          a11yTitle={`Delete ${device.deviceName || device.serialNumber}`}
                          onClick={() =>
                            setDeviceToDelete(device)
                          }
                        />
                      </Box>
                    ),
                  },
                ]}
                data={filteredDevices}
                sortable
                step={10}
                paginate
                border={{
                  body: {
                    color: "border",
                    side: "bottom",
                    size: "1px",
                  },
                  header: {
                    color: "border",
                    side: "bottom",
                    size: "1px",
                  },
                }}
              />
            </Box>
          ) : (
            <Box
              align="center"
              justify="center"
              pad="large"
              gap="small"
            >
              <CircleInformation
                color="text-weak"
                size="large"
              />
              <Heading level={4} size="small">
                No matching devices found
              </Heading>
              <Text
                color="text-weak"
                size="small"
                textAlign="center"
              >
                Try searching with a different device name,
                serial number, or category.
              </Text>
            </Box>
          )
        ) : (
          <Box
            align="center"
            justify="center"
            pad="large"
            gap="small"
          >
            <CircleInformation
              color="text-weak"
              size="large"
            />

            <Heading level={4} size="small">
              No devices added yet
            </Heading>

            <Text
              color="text-weak"
              size="small"
              textAlign="center"
            >
              Add your first device to start building your
              infrastructure inventory.
            </Text>

            <Button
              label="Add your first device"
              primary
              size="small"
              onClick={() => {
                resetForm();
                setShowWizard(true);
              }}
            />
          </Box>
        )}
      </Box>

      {/* DELETE CONFIRMATION MODAL
          Keep this OUTSIDE the inventory and DataTable containers. */}

      {deviceToDelete && (
        <Layer
          modal
          position="center"
          onEsc={() => setDeviceToDelete(null)}
          onClickOutside={() => setDeviceToDelete(null)}
        >
          <Box
            width="medium"
            pad="medium"
            gap="medium"
            background="background-front"
          >
            <Box gap="xsmall">
              <Heading level={2} size="small">
                Delete device
              </Heading>

              <Text color="text-weak" size="small">
                Are you sure you want to delete this device?
                This action cannot be undone.
              </Text>
            </Box>

            <Box
              background="background-back"
              pad="medium"
              round="small"
              gap="xsmall"
            >
              <Text
                color="text-weak"
                size="xsmall"
                weight="bold"
              >
                DEVICE DETAILS
              </Text>

              <Text weight="bold">
                {deviceToDelete.deviceName ||
                  deviceToDelete.serialNumber}
              </Text>

              <Text size="small" color="text-weak">
                Serial number: {deviceToDelete.serialNumber}
              </Text>

              <Text size="small" color="text-weak">
                Category: {deviceToDelete.deviceType}
              </Text>
            </Box>

            <Box
              direction="row"
              justify="end"
              gap="small"
            >
              <Button
                label="Cancel"
                onClick={() => setDeviceToDelete(null)}
              />

              <Button
                label="Delete device"
                primary
                color="status-critical"
                onClick={handleDeleteDevice}
              />
            </Box>
          </Box>
        </Layer>
      )}
    </Box>
  );
};

interface ReviewItemProps {
  label: string;
  value: string;
}

const ReviewItem = ({
  label,
  value,
}: ReviewItemProps) => (
  <Box
    direction="row"
    justify="between"
    align="center"
    gap="medium"
    wrap
  >
    <Text color="text-weak" size="small">
      {label}
    </Text>
    <Text size="small">
      {value || "-"}
    </Text>
  </Box>
);

export default DeviceOnboarding;
