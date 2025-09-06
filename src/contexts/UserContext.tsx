/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer } from "react";

import type { User } from "@/types";

type RequestStatus = "idle" | "pending" | "success" | "failed";

interface UserState {
  status: RequestStatus;
  user: User | null;
  error: Error | null;
}

type UserAction =
  | { type: "user/signin_started" }
  | { type: "user/signin_finished"; payload: User }
  | { type: "user/signin_failed"; payload: Error }
  | { type: "user/signout_started" }
  | { type: "user/signout_finished" }
  | { type: "user/signout_failed"; payload: Error };

function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case "user/signin_started":
    case "user/signout_started": {
      return {
        ...state,
        status: "pending",
        error: null,
      };
    }
    case "user/signin_finished": {
      return {
        ...state,
        status: "success",
        user: action.payload,
      };
    }
    case "user/signout_finished": {
      return {
        ...state,
        status: "idle",
        user: null,
      };
    }
    case "user/signin_failed":
    case "user/signout_failed": {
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

const initialState: UserState = {
  status: "idle",
  user: null,
  error: null,
};

const UserContext = createContext<UserState | null>(null);
UserContext.displayName = "UserState";

type UserDispatch = React.Dispatch<UserAction>;

const UserDispatchContext = createContext<UserDispatch | null>(null);
UserDispatchContext.displayName = "UserDispatch";

interface UserProviderProps {
  children: React.ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  return (
    <UserContext.Provider value={state}>
      <UserDispatchContext.Provider value={dispatch}>
        {children}
      </UserDispatchContext.Provider>
    </UserContext.Provider>
  );
}

export function useUser() {
  const state = useContext(UserContext);

  if (!state) {
    throw new Error("useUser must be used within the UserProvider");
  }

  return state;
}

export function useUserDispatch() {
  const dispatch = useContext(UserDispatchContext);

  if (!dispatch) {
    throw new Error("useUserDispatch must be used within the UserProvider");
  }

  return dispatch;
}
