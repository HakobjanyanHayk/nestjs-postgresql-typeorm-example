// eslint-disable-next-line check-file/folder-naming-convention
import { v4 as uuidv4 } from 'uuid';
import { S3MultipartEnum } from '@Enums';

const S3Filter: {
  [key in S3MultipartEnum | 'temp']: ({
    sellerId,
    buyerId,
    productId,
    orderId,
    fileName,
  }: {
    sellerId?: string;
    buyerId?: string;
    productId?: string;
    orderId?: string;
    fileName: string;
  }) => string;
} = {
  [S3MultipartEnum.products]: ({ sellerId, productId, fileName }) => {
    return `sellers/${sellerId}/products/${productId}/${uuidv4()}-${fileName}`;
  },
  [S3MultipartEnum.seller_orders]: ({ sellerId, orderId, fileName }) => {
    return `sellers/${sellerId}/orders/${orderId}-${fileName}`;
  },
  [S3MultipartEnum.seller_profile_image]: ({ sellerId, fileName }) => {
    return `sellers/${sellerId}/profile-image/${uuidv4()}-${fileName}`;
  },
  [S3MultipartEnum.buyer_profile_image]: ({ buyerId, fileName }) => {
    return `buyers/${buyerId}/profile-image/${uuidv4()}-${fileName}`;
  },
  [S3MultipartEnum.categories]: ({ fileName }): string => {
    return `static/categories/${uuidv4()}-${fileName}`;
  },
  [S3MultipartEnum.production]: ({ fileName }): string => {
    return `static/production/${uuidv4()}-${fileName}`;
  },
  temp: ({ fileName }): string => {
    return `temp/${uuidv4()}-${fileName}`;
  },
};

export { S3Filter };
