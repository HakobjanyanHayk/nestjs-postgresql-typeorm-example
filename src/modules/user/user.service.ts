import { Injectable, Logger } from '@nestjs/common';
import { DataSource, QueryFailedError, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { User, USER_EMAI_CONSTRAINT } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { DomoError } from '@/src/common/exception/domo.error';
import { ResponseCodeEnum } from '@/src/common/exception/response-codes.enum';
import { POSTGRES_UNIQUE_VIOLATION_ERROR } from '@/src/common/db';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    private readonly dataSource: DataSource,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  async createOne(createDto: CreateUserDto): Promise<User> {
    const { password, firstName, lastName, middleName, phoneNumber, photoFileId, ...dtoRest } =
      createDto;

    const hashedPassword = await this.hashPassword(createDto.password);

    try {
      return this.dataSource.manager.transaction(async (manager): Promise<User> => {
        const user = await manager.save(User, { ...dtoRest, password: hashedPassword });

        // Other Transactional operations can be performed here

        return user;
      });
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        error.driverError?.code === POSTGRES_UNIQUE_VIOLATION_ERROR &&
        error.driverError.constraint === USER_EMAI_CONSTRAINT
      ) {
        throw new DomoError(ResponseCodeEnum.USER_WITH_EMAIL_ALREADY_EXISTS, {
          email: createDto.email,
        });
      }

      throw error;
    }
  }

  getById(id: string): Promise<User | null> {
    return this.userRepository.findOneBy({ id });
  }

  getByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
      loadEagerRelations: false,
    });
  }

  getByIdOrFail(id: string): Promise<User> {
    return this.userRepository.findOneOrFail({
      where: { id },
    });
  }

  async getCurrentUser(id: string): Promise<User> {
    return this.userRepository.findOneOrFail({
      where: { id },
    });
  }
}
