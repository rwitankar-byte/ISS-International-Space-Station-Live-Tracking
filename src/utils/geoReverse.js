import axios from 'axios';

const FALLBACK_PLACE = 'Over ocean / remote area';

export async function reverseGeocode(lat, lng) {
  const url = 'https://api.bigdatacloud.net/data/reverse-geocode-client';
  const { data } = await axios.get(url, {
    params: {
      latitude: lat,
      longitude: lng,
      localityLanguage: 'en',
    },
  });

  return data.city || data.locality || data.principalSubdivision || data.countryName || FALLBACK_PLACE;
}

export default reverseGeocode;
