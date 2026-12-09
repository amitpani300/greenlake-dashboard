export interface DeviceFormData {
  deviceName: string;
  serialNumber: string;
  deviceType: string;
  secondaryIdentifier: string;
  location: string;
  connectionType: string;
  managementIp: string;
  environment: string;
}

export interface RegisteredDevice extends DeviceFormData {
  id: string;
  status: string;
  registeredOn: string;
}
