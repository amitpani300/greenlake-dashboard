import type { DeviceFormData, RegisteredDevice } from "../types/device";

const API_BASE_URL = "/api/devices";

interface ApiDevice {
  id: string;
  serialNumber: string;
  deviceName?: string;
  deviceType?: string;
  secondaryIdentifier?: string;
  location?: string;
  connectionType?: string;
  managementIp?: string;
  environment?: string;
  status?: string;
  registeredOn?: string;
}

const toRegisteredDevice = (device: ApiDevice): RegisteredDevice => ({
  id: device.id,
  serialNumber: device.serialNumber,
  deviceName: device.deviceName ?? "",
  deviceType: device.deviceType ?? "",
  secondaryIdentifier: device.secondaryIdentifier ?? "",
  location: device.location ?? "",
  connectionType: device.connectionType ?? "",
  managementIp: device.managementIp ?? "",
  environment: device.environment ?? "",
  status: device.status ?? "",
  registeredOn: device.registeredOn ?? "",
});

const readErrorMessage = async (response: Response): Promise<string> => {
  try {
    const body = (await response.json()) as { message?: string };
    return body.message || "The request could not be completed.";
  } catch {
    return "The request could not be completed.";
  }
};

export const getDevices = async (): Promise<RegisteredDevice[]> => {
  const response = await fetch(API_BASE_URL);
  if (!response.ok) throw new Error(await readErrorMessage(response));
  const data = (await response.json()) as ApiDevice[];
  return data.map(toRegisteredDevice);
};

export const registerDevice = async (
  device: DeviceFormData
): Promise<RegisteredDevice> => {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(device),
  });
  if (!response.ok) throw new Error(await readErrorMessage(response));
  const data = (await response.json()) as ApiDevice;
  return toRegisteredDevice(data);
};

export const updateDevice = async (
  id: string,
  device: DeviceFormData
): Promise<RegisteredDevice> => {
  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(device),
  });
  if (!response.ok) throw new Error(await readErrorMessage(response));
  const data = (await response.json()) as ApiDevice;
  return toRegisteredDevice(data);
};

export const deleteDevice = async (id: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error(await readErrorMessage(response));
};

export const updateDeviceStatus = async (
  id: string,
  status: string
): Promise<RegisteredDevice> => {
  const response = await fetch(
    `${API_BASE_URL}/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }
  );
  if (!response.ok) throw new Error(await readErrorMessage(response));
  const data = (await response.json()) as ApiDevice;
  return toRegisteredDevice(data);
};
