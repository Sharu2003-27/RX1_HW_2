import { ADD_PROFILE, REMOVE_PROFILE, CALCULATE_AVERAGE_AGE } from "./actionTypes";

export const addProfile = (profile) => ({
  type: ADD_PROFILE,
  payload: profile,
});

export const removeProfile = (profileId) => ({
  type: REMOVE_PROFILE,
  payload: profileId,
});

export const calculateAverageAge = () => ({
  type: CALCULATE_AVERAGE_AGE,
});
