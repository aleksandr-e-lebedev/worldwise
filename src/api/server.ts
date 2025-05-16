import { createServer, Response } from "miragejs";

import type { User, UserAttributes } from "@/types";
import { INVALID_EMAIL_OR_PASSWORD_MSG } from "@/config";
import { user } from "@/data/user";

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

function makeServer() {
  createServer({
    seeds(server) {
      server.db.loadData({ users: [user] });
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
    },
  });
}

makeServer();
