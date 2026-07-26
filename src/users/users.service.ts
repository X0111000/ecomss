import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserDocument } from './schema/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {

  constructor(@InjectModel(User.name) private usersModel: Model<User>) {}
  
  async create(createUserDto: CreateUserDto) {
    if (await this.usersModel.findOne({ name: createUserDto.name }).exec()) {
      return 'User already exists';
    }
    const user = new this.usersModel(createUserDto);
    return user.save();
  }

  async findAll() {
    return this.usersModel.find().exec();
  }

  async findOne(id: string): Promise<UserDocument | null> {
    return this.usersModel.findById(id).exec();
  }

  async findByUsername(username: string): Promise<UserDocument | null> {
    return this.usersModel.findOne({ name: username }).exec();
  }

  update(id: string, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`
  }

  remove(id: string) {
    return `This action removes a #${id} user`;
  }
}
