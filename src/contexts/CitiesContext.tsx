/* eslint-disable react-refresh/only-export-components */
import { useReducer, createContext, useContext } from "react";

import type { CityData } from "@/types";

type RequestStatus = "idle" | "pending" | "success" | "failed";

interface CitiesState {
  status: RequestStatus;
  cities: CityData[];
  selectedCity: CityData | null;
  error: Error | null;
}

type CitiesAction =
  | { type: "cities/fetching_started" }
  | { type: "cities/fetched"; payload: CityData[] }
  | { type: "cities/fetching_failed"; payload: Error }
  | { type: "city/fetching_started" }
  | { type: "city/fetched"; payload: CityData }
  | { type: "city/fetching_failed"; payload: Error }
  | { type: "city/posting_started" }
  | { type: "city/posted" }
  | { type: "city/posting_failed"; payload: Error }
  | { type: "city/deleting_started" }
  | { type: "city/deleted"; payload: CityData["id"] }
  | { type: "city/deleting_failed"; payload: Error };

function citiesReducer(state: CitiesState, action: CitiesAction): CitiesState {
  switch (action.type) {
    case "cities/fetching_started":
    case "city/fetching_started":
    case "city/posting_started":
    case "city/deleting_started": {
      return {
        ...state,
        status: "pending",
        error: null,
      };
    }
    case "cities/fetched": {
      return {
        ...state,
        status: "success",
        cities: action.payload,
      };
    }
    case "city/fetched": {
      return {
        ...state,
        status: "success",
        selectedCity: action.payload,
      };
    }
    case "city/posted": {
      return {
        ...state,
        status: "success",
      };
    }
    case "city/deleted": {
      return {
        ...state,
        status: "success",
        selectedCity:
          action.payload === state.selectedCity?.id ? null : state.selectedCity,
      };
    }
    case "cities/fetching_failed":
    case "city/fetching_failed":
    case "city/posting_failed":
    case "city/deleting_failed": {
      return {
        ...state,
        status: "failed",
        error: action.payload,
      };
    }
    default: {
      throw new Error(`Unknown action type: ${action.type}`);
    }
  }
}

const initialState: CitiesState = {
  status: "idle",
  cities: [],
  selectedCity: null,
  error: null,
};

const CitiesContext = createContext<CitiesState | null>(null);
CitiesContext.displayName = "CitiesState";

type CitiesDispatch = React.Dispatch<CitiesAction>;

const CitiesDispatchContext = createContext<CitiesDispatch | null>(null);
CitiesDispatchContext.displayName = "CitiesDispatch";

interface CitiesProviderProps {
  children: React.ReactNode;
}

export function CitiesProvider({ children }: CitiesProviderProps) {
  const [state, dispatch] = useReducer(citiesReducer, initialState);

  return (
    <CitiesContext.Provider value={state}>
      <CitiesDispatchContext.Provider value={dispatch}>
        {children}
      </CitiesDispatchContext.Provider>
    </CitiesContext.Provider>
  );
}

export function useCities() {
  const state = useContext(CitiesContext);

  if (!state) {
    throw new Error("useCities must be used within the CitiesProvider");
  }

  return state;
}

export function useCitiesDispatch() {
  const dispatch = useContext(CitiesDispatchContext);

  if (!dispatch) {
    throw new Error("useCitiesDispatch must be used within the CitiesProvider");
  }

  return dispatch;
}
