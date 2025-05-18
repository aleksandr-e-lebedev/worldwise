/* Server and Global State */

export interface Position {
  lat: number;
  lng: number;
}

export interface CityData {
  id: string;
  name: string;
  country: string;
  emoji: string;
  date: string;
  notes: string;
  position: Position;
}

export interface GetCitiesSuccessResponse {
  status: "success";
  results: number;
  data: {
    cities: CityData[];
  };
}

/* Authentication */

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
}

export interface UserAttributes {
  email: string;
  password: string;
}

export interface AuthSuccessResponse {
  status: "success";
  data: {
    user: Omit<User, "password">;
  };
}

export interface AuthFailedResponse {
  status: "failed";
  message: string;
}
