import { status } from "elysia";
import { addEmailJob } from "@digital-asset/queue";
import { EMAIL_TYPE, USER_STATUS } from "@digital-asset/constant";
import {
  findByEmail,
  findById,
  activateUser,
  type CreateUserSessionData,
  createUserSession,
  changePassword,
  getSession,
  removeSession,
  createToken,
  findToken,
  deleteToken,
} from "./repository";
import { getPublicURL } from "../utils";

const RESET_PASSWORD_EXPIRATION = Number(Bun.env["RESET_PASSWORD_EXPIRATION"]);
const RESET_PASSWORD_URL = Bun.env["RESET_PASSWORD_URL"] ?? "";
const LOGIN_URL = Bun.env["LOGIN_URL"] ?? "";

export const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const data = await findByEmail(email);
  if (!data) {
    throw new Error("Invalid email or password");
  }

  if (!data.user.password) {
    throw new Error("Inactive account. Please accept your invitation.");
  }

  const isValid = await Bun.password.verify(password, data.user.password);
  if (!isValid) throw new Error("Invalid email or password");

  return data;
};

export const createSession = async (data: CreateUserSessionData) => {
  return createUserSession(data);
};

/**
 * Sends a password reset email with a temporary token.
 */
export const forgotPassword = async (email: string) => {
  const data = await findByEmail(email);
  if (!data) {
    return status(404, {
      message: "User with the provided email does not exist.",
    });
  }

  if (data.user.status === USER_STATUS.PENDING) {
    return status(422, { message: "Cannot reset password for pending user" });
  }

  const token = Bun.randomUUIDv7();
  const link = `${RESET_PASSWORD_URL}${token}`;

  await createToken(
    data.user.id,
    token,
    "RESET_PASSWORD",
    RESET_PASSWORD_EXPIRATION,
  );

  try {
    await addEmailJob(EMAIL_TYPE.FORGOT_PASSWORD, {
      to: data.user.email,
      data: {
        name: data.user.name,
        resetURL: link,
      },
    });
    return status(200, { message: "Password reset email sent." });
  } catch {
    return status(500, { message: "Failed to send password reset email." });
  }
};

export const validateResetInvitation = async (token: string) => {
  const record = await findToken(token, "RESET_PASSWORD");
  if (!record) {
    return status(422, { message: "Invalid or expired password reset link." });
  }

  return status(200, { message: "Password reset link is valid." });
};

export const resetPassword = async ({
  token,
  password,
}: {
  token: string;
  password: string;
}) => {
  const record = await findToken(token, "RESET_PASSWORD");
  if (!record) {
    return status(422, { message: "Invalid or expired password reset link." });
  }

  const hashedPassword = await Bun.password.hash(password);
  const user = await changePassword({ id: record.userId, hashedPassword });

  await deleteToken(token);

  try {
    await addEmailJob(EMAIL_TYPE.PASSWORD_CHANGED, {
      to: user.email,
      data: {
        name: user.name,
        loginURL: LOGIN_URL,
      },
    });
  } catch {
    console.log("Failed to enqueue password changed email job.");
  }

  return status(200, { message: "Password changed successfully." });
};

export const validateInvite = async (token: string) => {
  const record = await findToken(token, "INVITE");
  if (!record) {
    return status(422, { message: "Invalid or expired invitation link." });
  }

  return status(200, { message: "Invitation is valid." });
};

export const acceptInvite = async ({
  token,
  password,
}: {
  token: string;
  password: string;
}) => {
  const record = await findToken(token, "INVITE");
  if (!record) {
    return status(422, { message: "Invalid or expired invitation link." });
  }

  const data = await findById(record.userId);
  if (!data) {
    return status(422, { message: "Invalid user" });
  }

  if (data.user.status !== USER_STATUS.PENDING) {
    return status(422, { message: "Invitation already accepted." });
  }

  const hashedPassword = await Bun.password.hash(password);

  await activateUser(data.user.id, hashedPassword);
  await deleteToken(token);

  return status(200, { message: "Invitation accepted successfully." });
};

export const getUserSession = async (jwtId: string) => {
  const session = await getSession(jwtId);

  if (!session) {
    throw new Error("Invalid session");
  }

  if (session.user.status !== USER_STATUS.ACTIVE) {
    throw new Error("User is not active");
  }

  const { id, avatar } = session.user;

  return {
    ...session.user,
    userId: id,
    avatar: avatar?.fileKey
      ? {
          fileName: avatar.fileName,
          fileSize: avatar.fileSize,
          mimeType: avatar.mimeType,
          url: getPublicURL(avatar.fileKey),
        }
      : null,
  };
};

export const logoutUser = async ({
  jwtId,
}: {
  jwtId: string;
  userId: string;
}) => {
  try {
    await removeSession(jwtId);
    return;
  } catch {
    throw new Error("Failed to logout user");
  }
};
