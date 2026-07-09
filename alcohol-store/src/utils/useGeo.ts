interface IUserLocation {
  latitude: number;
  longitude: number;
}

export function getUserLocation(): Promise<IUserLocation | null> {
  return new Promise((resolve) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => {
          // Если произошла ошибка, возвращаем null
          resolve(null);
        },
        { enableHighAccuracy: false, timeout: 3000 },
      );
    } else {
      // Если геолокация не поддерживается, возвращаем null
      resolve(null);
    }
  });
}

export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const EARTH_RADIUS_IN_METERS = 6371e3;
  const latitude1InRadians = (lat1 * Math.PI) / 180;
  const latitude2InRadians = (lat2 * Math.PI) / 180;
  const deltaLatitudeInRadians = ((lat2 - lat1) * Math.PI) / 180;
  const deltaLongitudeInRadians = ((lon2 - lon1) * Math.PI) / 180;

  const haversineFormulaComponent =
    Math.sin(deltaLatitudeInRadians / 2) *
      Math.sin(deltaLatitudeInRadians / 2) +
    Math.cos(latitude1InRadians) *
      Math.cos(latitude2InRadians) *
      Math.sin(deltaLongitudeInRadians / 2) *
      Math.sin(deltaLongitudeInRadians / 2);
  const angularDistance =
    2 *
    Math.atan2(
      Math.sqrt(haversineFormulaComponent),
      Math.sqrt(1 - haversineFormulaComponent),
    );

  const result = EARTH_RADIUS_IN_METERS * angularDistance;

  return Math.round(result);
}
