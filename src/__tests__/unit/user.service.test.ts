jest.mock("../../modules/users/user.repository", () => ({
  createUser: jest.fn()
}));

import { createUser } from "../../modules/users/user.repository";
import { createUserService } from "../../modules/users/user.service";

const mockedCreateUser = createUser as jest.MockedFunction<typeof createUser>;

describe("createUserService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should normalize input before persisting", async () => {
    mockedCreateUser.mockResolvedValueOnce({
      id: 1,
      email: "alice@example.com",
      full_name: "Alice Nguyen",
      created_at: "2026-03-15T00:00:00.000Z"
    });

    await createUserService({
      email: "ALICE@EXAMPLE.COM",
      fullName: "  Alice Nguyen  "
    });

    expect(mockedCreateUser).toHaveBeenCalledWith("alice@example.com", "Alice Nguyen");
  });
});
