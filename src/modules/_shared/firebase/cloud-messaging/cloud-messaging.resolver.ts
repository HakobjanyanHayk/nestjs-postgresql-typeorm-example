// eslint-disable-next-line check-file/folder-naming-convention
import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { GraphQLBoolean } from 'graphql/type';
import { Language, SellerId } from '@Decorators';
import { Languages } from '@Enums';
import { SellerGuard } from '@Guards';
import { UseGuards } from '@nestjs/common';
import { CloudMessagingService } from './cloud-messaging.service';
import { TestMessageDto } from './dto/test-message.dto';

@Resolver()
@UseGuards(SellerGuard)
export class CloudMessagingResolver {
  constructor(private readonly cloudMessagingService: CloudMessagingService) {}

  @Mutation(() => GraphQLBoolean)
  async testCloudMessage(
    @Args('input') input: TestMessageDto,
    @SellerId() sellerId: string,
    @Language() language: Languages,
  ): Promise<boolean> {
    return false;
    // return this.cloudMessagingService.composeMessage(input, language, sellerId);
  }
}
