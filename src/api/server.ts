import { createServer, Response } from "miragejs";

import type { User, UserAttributes, CityData } from "@/types";
import {
  INVALID_EMAIL_OR_PASSWORD_MSG,
  CITY_NOT_FOUND_MSG,
  CITY_DELETED_MSG,
  BIG_DATA_CLOUD_BASE_URL,
} from "@/config";
import { user } from "@/data/user";
import { cities } from "@/data/cities";

function makeSuccessAuthResponse(user: User) {
  const { id, name, email, avatar } = user;
  return new Response(
    200,
    {},
    { status: "success", data: { user: { id, name, email, avatar } } }
  );
}

function makeFailedAuthResponse() {
  return new Response(
    401,
    {},
    { status: "failed", message: INVALID_EMAIL_OR_PASSWORD_MSG }
  );
}

function makeFailedGetCityResponse() {
  return new Response(
    404,
    {},
    { status: "failed", message: CITY_NOT_FOUND_MSG }
  );
}

function makeFailedDeleteCityResponse() {
  return new Response(
    404,
    {},
    { status: "failed", message: CITY_NOT_FOUND_MSG }
  );
}

function makeServer() {
  createServer({
    seeds(server) {
      server.db.loadData({ users: [user], cities });
    },

    routes() {
      this.post("/api/signin", (schema, request) => {
        const { requestBody } = request;
        const { email, password } = JSON.parse(requestBody) as UserAttributes;
        const user = schema.db.users.findBy({ email }) as User | null;

        if (email === user?.email && password === user.password) {
          return makeSuccessAuthResponse(user);
        } else {
          return makeFailedAuthResponse();
        }
      });

      this.post("/api/signout", () => null);

      this.get("/api/cities", (schema) => {
        return {
          status: "success",
          results: (schema.db.cities as CityData[]).length,
          data: { cities: schema.db.cities as CityData[] },
        };
      });

      this.post("/api/cities", (schema, request) => {
        const data = JSON.parse(request.requestBody) as Omit<CityData, "id">;
        const city = schema.db.cities.insert(data) as CityData;
        return { status: "success", data: { city } };
      });

      this.get("/api/cities/:id", (schema, request) => {
        const id = request.params.id;
        const city = schema.db.cities.find(id) as CityData | null;
        if (city) {
          return { status: "success", data: { city } };
        } else {
          return makeFailedGetCityResponse();
        }
      });

      this.delete("/api/cities/:id", (schema, request) => {
        const id = request.params.id;
        const city = schema.db.cities.find(id) as CityData | null;

        if (city) {
          schema.db.cities.remove(id);
          return { status: "success", message: CITY_DELETED_MSG };
        } else {
          return makeFailedDeleteCityResponse();
        }
      });

      // API requests to an external domain
      this.passthrough(`${BIG_DATA_CLOUD_BASE_URL}/*`);
    },
  });
}

makeServer();
