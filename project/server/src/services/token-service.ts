import { UserDataSafe } from "../model/userModel";
import jwt from "jsonwebtoken";

class TokenService {
  static async generateTokens(payload: UserDataSafe) {
    const accessToken = await this.#generateAccessToken(payload);
    const refreshToken = await jwt.sign(
      payload,
      process.env.JWT_REFRESH_KEY as string,
      { expiresIn: "30d" }
    );

    return {
      accessToken,
      refreshToken,
    };
  }

  //   static async saveToken(userId: ObjectId, refreshToken: string) {
  //     const found = await findTokenAndUpdate(client, userId, refreshToken);
  //     if (found) {
  //       return;
  //     }

  //     await insertNewToken(client, { userId, token: refreshToken });
  //   }

  //   static async getTokens(payload: UserData) {
  //     const accessToken = await this.#generateAccessToken(payload);
  //     const tokenRecord = await findTokenByUserId(client, payload.userId);

  //     if (tokenRecord) {
  //       const refreshToken = tokenRecord.token;
  //       return { accessToken, refreshToken };
  //     }

  //     throw new Error("No token found for user: " + payload.name);
  //   }

  //   static async removeToken(refreshToken: string) {
  //     await removeToken(client, refreshToken);
  //   }

  //   static async validateAccessToken(token: string) {
  //     try {
  //       return await verify(token, process.env.JWT_ACCESS_KEY as string);
  //     } catch (e) {
  //       return null;
  //     }
  //   }

  //   static async validateRefreshToken(token: string) {
  //     try {
  //       return await verify(token, process.env.JWT_REFRESH_KEY as string);
  //     } catch (e) {
  //       return null;
  //     }
  //   }

  static async #generateAccessToken(payload: UserDataSafe) {
    return await jwt.sign(payload, process.env.JWT_ACCESS_KEY as string, {
      expiresIn: "30m",
    });
  }
}

export default TokenService;
