import jwt from "jsonwebtoken";
import { SafeUser } from "../dtos/userDTO";
import CredentialsModel from "../model/credentialsModel";

class TokenService {
  static async generateTokens(payload: SafeUser) {
    const accessToken = await this.#generateAccessToken(payload);
    const refreshToken = await jwt.sign(
      payload,
      process.env.JWT_REFRESH_KEY as string,
      { expiresIn: "7d" }
    );

    return {
      accessToken,
      refreshToken,
    };
  }

  static async saveToken(email: string, refreshToken: string) {
    await CredentialsModel.replaceRefreshToken(email, refreshToken);
  }

  //   static async getTokens(payload: UserData) {
  //     const accessToken = await this.#generateAccessToken(payload);
  //     const tokenRecord = await findTokenByUserId(client, payload.userId);

  //     if (tokenRecord) {
  //       const refreshToken = tokenRecord.token;
  //       return { accessToken, refreshToken };
  //     }

  //     throw new Error("No token found for user: " + payload.name);
  //   }

  static async removeToken(email: string) {
    await CredentialsModel.removeRefreshToken(email);
  }

  //   static async validateAccessToken(token: string) {
  //     try {
  //       return await jwt.verify(token, process.env.JWT_ACCESS_KEY as string);
  //     } catch (e) {
  //       return null;
  //     }
  //   }

  //   static async validateRefreshToken(token: string) {
  //     try {
  //       return await jwt.verify(token, process.env.JWT_REFRESH_KEY as string);
  //     } catch (e) {
  //       return null;
  //     }
  //   }

  static async #generateAccessToken(payload: SafeUser) {
    return await jwt.sign(payload, process.env.JWT_ACCESS_KEY as string, {
      expiresIn: "30m",
    });
  }
}

export default TokenService;
