import * as MediaLibrary from 'expo-media-library';
import * as ImagePicker from 'expo-image-picker';

export interface PermissionStatus {
  mediaLibrary: boolean;
  camera: boolean;
}

export class PermissionService {
  static async requestAllPermissions(): Promise<PermissionStatus> {
    const [mediaLibraryStatus, cameraStatus] = await Promise.all([
      MediaLibrary.requestPermissionsAsync(),
      ImagePicker.requestCameraPermissionsAsync(),
    ]);

    return {
      mediaLibrary: mediaLibraryStatus.status === 'granted',
      camera: cameraStatus.status === 'granted',
    };
  }

  static async checkPermissions(): Promise<PermissionStatus> {
    const [mediaLibraryStatus, cameraStatus] = await Promise.all([
      MediaLibrary.getPermissionsAsync(),
      ImagePicker.getCameraPermissionsAsync(),
    ]);

    return {
      mediaLibrary: mediaLibraryStatus.status === 'granted',
      camera: cameraStatus.status === 'granted',
    };
  }

  static async requestMediaLibraryPermission(): Promise<boolean> {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    return status === 'granted';
  }

  static async requestCameraPermission(): Promise<boolean> {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    return status === 'granted';
  }
}