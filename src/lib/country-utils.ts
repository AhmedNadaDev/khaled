import countries from 'country-list';
import { getCountryCallingCode } from 'libphonenumber-js';

// Get all countries with their codes
export const getAllCountries = () => {
  const countryData = countries.getData();
  return countryData.map(country => ({
    name: country.name,
    code: country.code,
  }));
};

// Get country code
export const getCallingCode = (countryCode: string) => {
  try {
    return `+${getCountryCallingCode(countryCode as any)}`;
  } catch {
    return '+965'; // fallback to Kuwait
  }
};

// Map country name to code
export const getCountryCode = (countryName: string) => {
  const country = countries.getData().find(c => c.name === countryName);
  return country?.code || 'KW';
};

// Map country code to name
export const getCountryName = (countryCode: string) => {
  return countries.getName(countryCode) || 'Kuwait';
};
