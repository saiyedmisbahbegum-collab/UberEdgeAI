import { State, City } from 'country-state-city';

// Returns all Indian states & union territories formatted for dropdowns
export const getIndianStates = () => {
  return State.getStatesOfCountry('IN').map((state) => ({
    label: state.name,
    value: state.isoCode, // e.g., 'GJ' for Gujarat, 'MH' for Maharashtra
  }));
};

// Returns cities only for the selected state isoCode (e.g., 'GJ')
export const getCitiesByState = (stateCode) => {
  if (!stateCode) return [];
  return City.getCitiesOfState('IN', stateCode).map((city) => ({
    label: city.name,
    value: city.name,
  }));
};
