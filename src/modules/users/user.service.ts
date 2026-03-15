import { createUser } from "./user.repository";
import type { CreateUserInput } from "./user.schema";

export async function createUserService(payload: CreateUserInput) {
  return createUser(payload.email.toLowerCase(), payload.fullName.trim());
}
