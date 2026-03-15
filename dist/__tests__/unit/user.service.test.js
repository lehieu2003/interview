"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
jest.mock("../../modules/users/user.repository", () => ({
    createUser: jest.fn()
}));
const user_repository_1 = require("../../modules/users/user.repository");
const user_service_1 = require("../../modules/users/user.service");
const mockedCreateUser = user_repository_1.createUser;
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
        await (0, user_service_1.createUserService)({
            email: "ALICE@EXAMPLE.COM",
            fullName: "  Alice Nguyen  "
        });
        expect(mockedCreateUser).toHaveBeenCalledWith("alice@example.com", "Alice Nguyen");
    });
});
