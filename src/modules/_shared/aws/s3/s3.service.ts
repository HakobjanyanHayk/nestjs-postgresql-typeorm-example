// eslint-disable-next-line check-file/folder-naming-convention
import {
  AbortMultipartUploadCommand,
  AbortMultipartUploadCommandOutput,
  CompleteMultipartUploadCommand,
  CopyObjectCommand,
  CreateMultipartUploadCommand,
  CreateMultipartUploadCommandOutput,
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
  UploadPartCommand,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// eslint-disable-next-line import/no-extraneous-dependencies
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { InjectModel } from '@nestjs/mongoose';
import { Files, FilesDocument } from '@Schemas';
import { Model } from 'mongoose';
import { ExtendedS3MultipartEnum, S3AccessByUserType } from '@Enums';
import { ACCESS_TO_S3_DECLINED, GoError, parameterizedErrorMessages } from '@Common/exception';
import {
  AbortMultipartUploadDto,
  CompleteMultipartUploadDto,
  CreateMultipartUploadDto,
  GetPresignedUrlDto,
} from './dto';
import { S3Filter } from './s3.filter';
import { USER_TYPES } from '@/src/enums/user-types.enum';
import { EnvironmentVariables } from '@/src/env.validation';

@Injectable()
export class S3Service {
  private readonly s3: S3Client;

  private readonly imageBucketName: string;

  private readonly videoBucketName: string;

  constructor(
    private readonly configService: ConfigService<EnvironmentVariables, true>,

    @InjectModel(Files.name)
    private readonly filesModel: Model<FilesDocument>,
  ) {
    this.s3 = new S3Client({
      region: this.configService.get<string>('AWS_REGION'),
      credentials: {
        accessKeyId: this.configService.get<string>('AWS_ACCESS_KEY_ID'),
        secretAccessKey: this.configService.get<string>('AWS_SECRET_ACCESS_KEY'),
      },
    });
    this.imageBucketName = this.configService.get<string>('AWS_IMAGE_BUCKET_NAME');
    this.videoBucketName = this.configService.get<string>('AWS_VIDEO_BUCKET_NAME');
  }

  // Initiate Multipart Upload
  async createMultipartUpload(
    { fileName, contentType, path }: CreateMultipartUploadDto,
    userId: string | undefined, // sellerId | buyerId
    userType: USER_TYPES,
  ): Promise<Pick<CreateMultipartUploadCommandOutput, 'UploadId' | 'Key'>> {
    // Checking folder access by user type
    if (!S3AccessByUserType[userType].includes(path)) {
      throw new GoError(
        ACCESS_TO_S3_DECLINED,
        parameterizedErrorMessages[ACCESS_TO_S3_DECLINED](userType, path),
      );
    }

    let Key: string;
    switch (path) {
      case ExtendedS3MultipartEnum.seller_profile_image:
        Key = S3Filter[path]({ sellerId: userId, fileName });
        break;
      case ExtendedS3MultipartEnum.buyer_profile_image:
        Key = S3Filter[path]({ buyerId: userId, fileName });
        break;
      default:
        Key = S3Filter.temp({ fileName });
        break;
    }

    // check if video, change bucket

    const Bucket = this.isVideoMimeType(contentType) ? this.videoBucketName : this.imageBucketName;
    const command = new CreateMultipartUploadCommand({ Bucket, Key, ContentType: contentType });
    const response = await this.s3.send(command);

    return {
      UploadId: response.UploadId,
      Key: response.Key,
    };
  }

  // 2. Get Pre-signed URL for each part
  async getPreSignedUrlForMultipartUpload({
    uploadId,
    partNumber,
    key,
  }: GetPresignedUrlDto): Promise<{ url: string }> {
    const Bucket = this.isVideo(key) ? this.videoBucketName : this.imageBucketName;
    const command = new UploadPartCommand({
      Bucket,
      Key: key,
      PartNumber: partNumber,
      UploadId: uploadId,
    });

    // Pre-signed URL for direct upload to S3
    const url = await getSignedUrl(this.s3, command, { expiresIn: 3600 });

    return {
      url,
    };
  }

  // 3.1 Complete Multipart Upload
  async completeMultipartUpload({
    uploadId,
    key,
    parts,
  }: CompleteMultipartUploadDto): Promise<{ id: string }> {
    const isVideo = this.isVideo(key);
    const Bucket = isVideo ? this.videoBucketName : this.imageBucketName;
    const command = new CompleteMultipartUploadCommand({
      Bucket,
      Key: key,
      UploadId: uploadId,
      MultipartUpload: {
        Parts: parts,
      },
    });

    await this.s3.send(command);

    //TODO: Move to files service
    let s3PreviewKey: string | undefined;
    if (isVideo) {
      // The regex \.\w+$ matches the last dot (.) followed by any word characters (which represent the file extension).
      s3PreviewKey = key.replace(/\.\w+$/, '.jpg');
    }

    const file = await this.filesModel.create({
      s3Key: key,
      s3PreviewKey,
    });

    return {
      id: file._id.toString(),
    };
  }

  // 3.2 Abort Multipart Upload
  async abortMultipartUpload({
    uploadId,
    key,
  }: AbortMultipartUploadDto): Promise<AbortMultipartUploadCommandOutput> {
    const Bucket = this.isVideo(key) ? this.videoBucketName : this.imageBucketName;
    const command = new AbortMultipartUploadCommand({
      Bucket,
      Key: key,
      UploadId: uploadId,
    });

    return this.s3.send(command);
  }

  async deleteObject(Key: string): Promise<void> {
    const Bucket = this.isVideo(Key) ? this.videoBucketName : this.imageBucketName;
    const deleteCommand = new DeleteObjectCommand({ Bucket, Key });

    await this.s3.send(deleteCommand);
  }

  async copyObject(
    oldPath: string,
    oldBucket: string,
    newPath: string,
    newBucket: string,
  ): Promise<void> {
    const copyCommand = new CopyObjectCommand({
      Bucket: oldBucket, // Destination bucket
      CopySource: `${newBucket}/${oldPath}`, // Full path of the source file
      Key: newPath, // Destination path
    });

    await this.s3.send(copyCommand);
  }

  async moveObject(oldPath: string, newPath: string): Promise<void> {
    const bucket = this.isVideo(oldPath) ? this.videoBucketName : this.imageBucketName;

    await this.copyObject(oldPath, bucket, newPath, bucket);
    await this.deleteObject(oldPath);
  }

  async directUpload(path: string, buffer: Buffer, isVideo = false): Promise<void> {
    try {
      const Bucket = isVideo ? this.videoBucketName : this.imageBucketName;
      const uploadParams = {
        Bucket,
        Key: path,
        Body: buffer,
        ContentType: 'image/png', //TODO: Move to params
      };

      await this.s3.send(new PutObjectCommand(uploadParams));
    } catch (err) {
      console.error('Error uploading QR code to S3:', err);
    }
  }

  private isVideo(s3Key: string): boolean {
    const videoExtensions = ['mp4', 'mov', 'avi', 'wmv', 'flv', 'mkv', 'webm', 'mpeg', 'mpg'];

    const extension = s3Key.split('.').pop()?.toLowerCase();

    return extension ? videoExtensions.includes(extension) : false;
  }

  private isVideoMimeType(mimeType: string): boolean {
    return mimeType.toLowerCase().startsWith('video/');
  }
}
