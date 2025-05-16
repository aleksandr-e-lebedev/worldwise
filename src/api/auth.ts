import type { User, AuthSuccessResponse, AuthFailedResponse } from "@/types";
import { sleep } from "@/utils";
import { DEFAULT_ERR_MSG } from "@/config";

export async function signin(
  email: string,
  password: string
): Promise<Omit<User, "password">> {
  await sleep();

  const res = await fetch("/api/signin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const { message } = (await res.json()) as AuthFailedResponse;
    throw new Error(message);
  }

  const { data } = (await res.json()) as AuthSuccessResponse;
  return data.user;
}

export async function signout(): Promise<null> {
  await sleep();

  const res = await fetch("/api/signout", {
    method: "POST",
  });

  if (!res.ok) throw new Error(DEFAULT_ERR_MSG);
  return null;
}
