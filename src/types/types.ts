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

export interface PostCitySuccessResponse {
  status: "success";
  data: {
    city: CityData;
  };
}

export interface GetCitySuccessResponse {
  status: "success";
  data: {
    city: CityData;
  };
}

export interface GetCityFailedResponse {
  status: "failed";
  message: string;
}

export interface DeleteCitySuccessResponse {
  status: "success";
  message: string;
}

export interface DeleteCityFailedResponse {
  status: "failed";
  message: string;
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

/* BigData Cloud API */

interface AdministrativeObject {
  name?: string;
  description?: string;
  isoName?: string;
  order: number;
  adminLevel: number;
  isoCode?: string;
  wikidataId?: string;
  geonameId?: number;
  chinaAdminCodestring?: string;
}

interface InformativeObject {
  name?: string;
  description?: string;
  isoName?: string;
  order: number;
  adminLevel?: number;
  isoCode?: string;
  wikidataId?: string;
  geonameId?: number;
  chinaAdminCodestring?: string;
}

export interface BigDataCloudSuccessResponse {
  latitude: number;
  lookupSource: string;
  longitude: number;
  localityLanguageRequested: string;
  continent?: string;
  continentCode: string;
  countryName?: string;
  countryCode: string;
  principalSubdivision?: string;
  principalSubdivisionCode: string;
  city?: string;
  locality?: string;
  postcode?: string;
  plusCode: string;
  fips?: {
    state: string;
    county: string;
    countySubdivision: string;
    place?: string;
  };
  csdCode?: string;
  localityInfo: {
    administrative?: AdministrativeObject[];
    informative?: InformativeObject[];
  };
}
