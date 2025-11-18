import { Injectable } from '@nestjs/common';
import { algoliasearch, Algoliasearch, DeletedAtResponse, SaveObjectResponse } from 'algoliasearch';
import { ConfigService } from '@nestjs/config';
import { EnvironmentVariables } from '@/src/env.validation';

@Injectable()
export class AlgoliaService {
  private readClient: Algoliasearch;

  private writeClient: Algoliasearch;

  private indexName: string;

  constructor(private readonly configService: ConfigService<EnvironmentVariables, true>) {
    const appId = this.configService.get<string>('ALGOLIA_APP_ID');
    const writeApiKey = this.configService.get<string>('ALGOLIA_WRITE_API_KEY');
    const readApiKey = this.configService.get<string>('ALGOLIA_READ_API_KEY');

    this.readClient = algoliasearch(appId, readApiKey);
    this.writeClient = algoliasearch(appId, writeApiKey);
    this.indexName = 'dev_PRODUCTS';
  }

  async saveObject(body: Record<string, any>): Promise<SaveObjectResponse> {
    return this.writeClient.saveObject({
      indexName: this.indexName,
      body,
    });
  }

  async deleteObject(objectID: string): Promise<DeletedAtResponse> {
    return this.writeClient.deleteObject({
      indexName: this.indexName,
      objectID,
    });
  }

  async search(
    query: string,
    facetFiltersObj: Record<string, string>,
    pagination: { page: number; perPage: number },
  ): Promise<any> {
    const facetFilters = Object.entries(facetFiltersObj).map(([key, value]) => `${key}:${value}`);

    return this.readClient.searchSingleIndex({
      indexName: this.indexName,
      searchParams: {
        query, // Search string.
        facetFilters, // Filter by categoryId, EXAMPLE: // facetFilters: ['categoryId:670269d8553b3ac32a559db4'],
        hitsPerPage: pagination.perPage,
        page: pagination.page - 1, // Frontend counting from 1, Algolia counting from 0
      },
    });
  }
}
