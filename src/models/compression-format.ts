import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compression algorithm used to compress the output text of the job. */
export const CompressionFormat = {
  Gzip: "GZIP",
  Lz4: "LZ4",
  Snappy: "SNAPPY",
  Bzip2: "BZIP2",
  Deflate: "DEFLATE",
  Lzo: "LZO",
  Brotli: "BROTLI",
  Zstd: "ZSTD",
  Zlib: "ZLIB",
} as const;
export type CompressionFormat = (typeof CompressionFormat)[keyof typeof CompressionFormat] | (string & {});

export const compressionFormatSchema: EnumSchema<CompressionFormat> =
  s.enumOf<CompressionFormat>(CompressionFormat);
