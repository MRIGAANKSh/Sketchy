import "server-only";
import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
} from "crypto";

const getEncryptionKey = (): Buffer => {
  const key = process.env.CREDENTIAL_ENCRYPTION_KEY;

  if (!key || !/^[a-fA-F0-9]{64}$/.test(key)) {
    throw new Error(
      "CREDENTIAL_ENCRYPTION_KEY must be a 64-character hexadecimal key."
    );
  }

  return Buffer.from(key, "hex");
};

export function encryptSecret(secret: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    iv
  );

  const encrypted = Buffer.concat([
    cipher.update(secret, "utf8"),
    cipher.final(),
  ]);

  const authTag = cipher.getAuthTag();

  return {
    encryptedSecret: encrypted.toString("base64"),
    encryptionIv: iv.toString("base64"),
    encryptionAuthTag: authTag.toString("base64"),
  };
}

export function decryptSecret(data: {
  encrypted_secret: string;
  encryption_iv: string;
  encryption_auth_tag: string;
}) {
  const decipher = createDecipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    Buffer.from(data.encryption_iv, "base64")
  );

  decipher.setAuthTag(
    Buffer.from(data.encryption_auth_tag, "base64")
  );

  const decrypted = Buffer.concat([
    decipher.update(
      Buffer.from(data.encrypted_secret, "base64")
    ),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
}