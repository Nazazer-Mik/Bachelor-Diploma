import { AES, enc } from "crypto-js";

class URLEncryption {
  static encryptPart(part: string, key: string): string {
    const hashBase64 = AES.encrypt(part, key).toString();
    return enc.Hex.stringify(enc.Base64.parse(hashBase64));
  }

  static decryptPart(hashHex: string, key: string): string {
    const hashBase64 = enc.Base64.stringify(enc.Hex.parse(hashHex));
    return AES.decrypt(hashBase64, key).toString(enc.Utf8);
  }
}

export default URLEncryption;
