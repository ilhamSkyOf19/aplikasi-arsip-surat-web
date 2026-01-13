import fs from "fs";
import path from "path";
import crypto from "crypto";

const PASSWORD = process.env.FILE_SECRET || "super-rahasia";

export class EncryptService {
  // enkripsi
  static encryptFile(inputPath: string, outputDir: string): string {
    // baca file asli
    const fileData = fs.readFileSync(inputPath);

    // crypto material
    const salt = crypto.randomBytes(16);
    const iv = crypto.randomBytes(12);

    const key = crypto.pbkdf2Sync(PASSWORD, salt, 100_000, 32, "sha256");

    const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);

    const encrypted = Buffer.concat([cipher.update(fileData), cipher.final()]);

    const tag = cipher.getAuthTag();

    // gabung metadata + encrypted data
    const finalBuffer = Buffer.concat([salt, iv, tag, encrypted]);

    // generate filename
    const originalName = path.basename(inputPath, path.extname(inputPath));
    const ext = path.extname(inputPath);
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const random = Math.floor(Math.random() * 1e6);

    const encryptedName = `${originalName}-${date}-${random}${ext}.enc`;
    const outputPath = path.join(outputDir, encryptedName);

    fs.writeFileSync(outputPath, finalBuffer);

    return outputPath;
  }

  //   enkripsi
  static decryptFileBuffer(encryptedBuffer: Buffer): Buffer {
    const salt = encryptedBuffer.subarray(0, 16);
    const iv = encryptedBuffer.subarray(16, 28);
    const tag = encryptedBuffer.subarray(28, 44);
    const encrypted = encryptedBuffer.subarray(44);

    const key = crypto.pbkdf2Sync(PASSWORD, salt, 100_000, 32, "sha256");

    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);

    return Buffer.concat([decipher.update(encrypted), decipher.final()]);
  }
}
