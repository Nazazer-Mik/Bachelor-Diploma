// class TokenService {
//     static async generateTokens(payload: UserData) {
//       const accessToken = await this.#generateAccessToken(payload);
//       const refreshToken = await sign(
//         { ...payload, exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60 * 30 }, // Expires in 30 days
//         process.env.JWT_REFRESH_KEY as string,
//         process.env.JWT_ALG as any
//       );

//       return {
//         accessToken,
//         refreshToken,
//       };
//     }

//     static async saveToken(userId: ObjectId, refreshToken: string) {
//       const found = await findTokenAndUpdate(client, userId, refreshToken);
//       if (found) {
//         return;
//       }

//       await insertNewToken(client, { userId, token: refreshToken });
//     }

//     static async getTokens(payload: UserData) {
//       const accessToken = await this.#generateAccessToken(payload);
//       const tokenRecord = await findTokenByUserId(client, payload.userId);

//       if (tokenRecord) {
//         const refreshToken = tokenRecord.token;
//         return { accessToken, refreshToken };
//       }

//       throw new Error("No token found for user: " + payload.name);
//     }

//     static async removeToken(refreshToken: string) {
//       await removeToken(client, refreshToken);
//     }

//     static async validateAccessToken(token: string) {
//       try {
//         return await verify(
//           token,
//           process.env.JWT_ACCESS_KEY as string,
//           process.env.JWT_ALG as SignatureAlgorithm
//         );
//       } catch (e) {
//         return null;
//       }
//     }

//     static async validateRefreshToken(token: string) {
//       try {
//         return await verify(
//           token,
//           process.env.JWT_REFRESH_KEY as string,
//           process.env.JWT_ALG as SignatureAlgorithm
//         );
//       } catch (e) {
//         return null;
//       }
//     }

//     static async #generateAccessToken(payload: UserData) {
//       return await sign(
//         { ...payload, exp: Math.floor(Date.now() / 1000) + 60 * 30 }, // Expires in 30 minutes
//         process.env.JWT_ACCESS_KEY as string,
//         process.env.JWT_ALG as any
//       );
//     }
//   }

//   export default TokenService;
