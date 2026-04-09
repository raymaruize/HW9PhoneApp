import Geolocation from '@react-native-community/geolocation';

export type LocationLookupResult = {
  status: 'granted' | 'denied' | 'error';
  cityOrLocation?: string;
  message?: string;
};

export async function resolveCurrentLocation(): Promise<LocationLookupResult> {
  try {
    const permissionGranted = await new Promise<boolean>((resolve) => {
      Geolocation.requestAuthorization(
        () => resolve(true),
        () => resolve(false),
      );
    });

    if (!permissionGranted) {
      return {
        status: 'denied',
        message: 'Location permission was denied. Please enter location manually.',
      };
    }

    const coords = await new Promise<{ coords: { latitude: number; longitude: number } }>((resolve, reject) => {
      Geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      });
    });

    const lat = coords.coords.latitude;
    const lon = coords.coords.longitude;
    const city = `${lat.toFixed(3)}, ${lon.toFixed(3)}`;

    if (!city) {
      return {
        status: 'error',
        message: 'Location found, but no city name was available. Please enter manually.',
      };
    }

    return {
      status: 'granted',
      cityOrLocation: city,
    };
  } catch {
    return {
      status: 'error',
      message: 'Unable to get current location. Please enter location manually.',
    };
  }
}