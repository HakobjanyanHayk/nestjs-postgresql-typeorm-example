import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SuperAdmin } from './super-admins.entity';

@Injectable()
export class SuperAdminService {
  constructor(
    @InjectRepository(SuperAdmin)
    private readonly superAdminRepository: Repository<SuperAdmin>,
  ) {}

  async getMe(id: string): Promise<SuperAdmin> {
    return this.superAdminRepository.findOneByOrFail({ id });
  }

  getById(id: string): Promise<SuperAdmin | null> {
    return this.superAdminRepository.findOneBy({ id });
  }

  getByEmail(email: string): Promise<SuperAdmin | null> {
    return this.superAdminRepository.findOne({
      where: { email },
    });
  }

  getByIdOrFail(id: string): Promise<SuperAdmin> {
    return this.superAdminRepository.findOneByOrFail({ id });
  }
}
