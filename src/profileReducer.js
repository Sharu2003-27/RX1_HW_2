import { ADD_PROFILE, REMOVE_PROFILE, CALCULATE_AVERAGE_AGE } from "./actionTypes";

const initialState = {
  profiles: [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 35 },
  ],
  averageAge: 0,
};

function profileReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PROFILE:
      return {
        ...state,
        profiles: [...state.profiles, action.payload],
      };
    case REMOVE_PROFILE:
      return {
        ...state,
        profiles: state.profiles.filter(
          (profile) => profile.id !== action.payload
        ),
      };
    case CALCULATE_AVERAGE_AGE: {
      const totalAge = state.profiles.reduce(
        (acc, profile) => acc + Number(profile.age),
        0
      );
      const averageAge =
        state.profiles.length > 0 ? totalAge / state.profiles.length : 0;
      return {
        ...state,
        averageAge: averageAge,
      };
    }
    default:
      return state;
  }
}

export default profileReducer;
