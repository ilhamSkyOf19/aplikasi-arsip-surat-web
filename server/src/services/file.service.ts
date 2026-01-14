import { Request } from "express";
import { existsSync, mkdirSync } from "fs";
import { access, unlink } from "fs/promises";
import multer, { FileFilterCallback, Multer } from "multer";
import path from "path";
import fs from "fs";
import { EncryptService } from "./encrypt.service";

export class FileService {
  // upload
  static upload(pathname: string, name: string): Multer {
    // create storage for multer
    const storage = multer.diskStorage({
      // destination
      destination: function (
        _req: Request,
        _file: Express.Multer.File,
        cb: (error: Error | null, destination: string) => void
      ) {
        // initialize folder for upload
        // base folder
        const baseFolder = path.join(__dirname, "../../public/uploads");
        const upload: string = path.join(baseFolder, pathname);

        // check folder upload
        if (!existsSync(baseFolder)) {
          // create folder uploads
          mkdirSync(baseFolder, {
            recursive: true,
          });
        }
        // check existing folder
        if (!existsSync(upload)) {
          // create folder folder destination
          mkdirSync(upload, {
            recursive: true,
          });
        }

        // callback
        cb(null, upload);
      },

      //   filename
      filename: function (
        _req: Request,
        file: Express.Multer.File,
        cb: (error: Error | null, filename: string) => void
      ) {
        // generate uniq for pathname
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

        // callback
        cb(
          null,
          name +
            "-" +
            uniqueSuffix +
            path.extname(file.originalname).toLowerCase()
        );
      },
    });
    //   file filter
    const fileFilter = (
      _req: Request,
      file: Express.Multer.File,
      cd: FileFilterCallback
    ): void => {
      // cek
      if (file.mimetype === "application/pdf") {
        cd(null, true);
      } else {
        cd(new Error("Invalid file type"));
      }
    };

    // upload
    return multer({
      storage,
      fileFilter,
      limits: { fileSize: 2 * 1024 * 1024, files: 5 }, // max 4MB
    });
  }

  //   delete file from request
  static async deleteFileFromRequest(
    filePaths: string | string[]
  ): Promise<void> {
    // cek file
    if (!filePaths) return;

    // convert array if filePaths no array
    const paths = Array.isArray(filePaths) ? filePaths : [filePaths];

    // delete file
    await Promise.all(
      paths.map(async (filePath) => {
        try {
          // cek file exist
          await access(filePath);

          // delete file
          await unlink(filePath);

          // cek console
          console.log("file deleted");
        } catch (error) {
          // cek console
          console.log(error);
        }
      })
    );
  }

  // delete file from path
  static async deleteFileFromPath(
    folder: string,
    files: string | string[]
  ): Promise<void> {
    // cek path
    if (!folder || !files) return;

    const arrayfiles = Array.isArray(files) ? files : [files];

    try {
      await Promise.all(
        arrayfiles.map(async (file) => {
          const fullPath = path.join(
            __dirname,
            "../../public",
            "uploads",
            folder,
            file
          );

          try {
            // cek file exist
            await access(fullPath);

            // delete file
            await unlink(fullPath);

            // cek console
            console.log("file deleted");
          } catch (error) {
            // cek console
            console.log(error);
          }
        })
      );
    } catch (error) {
      // cek console
      console.log(error);
    }
  }

  // enkripsi
  static encryptUploadedFiles(
    files: Express.Multer.File[],
    folder: "surat-masuk" | "surat-keluar"
  ) {
    const encryptedDir = path.join(__dirname, `../../public/uploads/${folder}`);

    if (!fs.existsSync(encryptedDir)) {
      fs.mkdirSync(encryptedDir, { recursive: true });
    }

    return files.map((file) => {
      const encryptedPath = EncryptService.encryptFile(file.path, encryptedDir);

      // hapus tmp file
      fs.unlinkSync(file.path);

      return {
        filename: path.basename(encryptedPath),
        path: encryptedPath,
      };
    });
  }

  // download
  static downloadDecryptedFile(
    folder: "surat-masuk" | "surat-keluar",
    filename: string
  ): { buffer: Buffer; originalName: string } {
    // pastikan .enc
    const encryptedFilename = filename.endsWith(".enc")
      ? filename
      : `${filename}.enc`;

    const filePath = path.join(
      __dirname,
      `../../public/uploads/${folder}`,
      encryptedFilename
    );

    if (!fs.existsSync(filePath)) {
      throw new Error("File tidak ditemukan");
    }

    const encryptedBuffer = fs.readFileSync(filePath);
    const decryptedBuffer = EncryptService.decryptFileBuffer(encryptedBuffer);

    return {
      buffer: decryptedBuffer,
      originalName: encryptedFilename.replace(".enc", ""),
    };
  }
}
