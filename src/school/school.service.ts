import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateSchoolDto } from './dto/create-school.dto';
import { UpdateSchoolDto } from './dto/update-school.dto';
import { isValidObjectId, Model } from 'mongoose';
import { School } from './entities/school.entity';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class SchoolService {

  constructor(
    @InjectModel(School.name)
    private readonly schoolSchemaModel: Model<School>) 
    {}



  private handleExceptions(error: any) {
    if (error.code === 11000) {
      throw new BadRequestException(`${JSON.stringify(error.keyValue)} already exists`);
    }
    throw new InternalServerErrorException('Check the logs');
  }


  async create(createSchoolDto: CreateSchoolDto) {
    try {
      createSchoolDto.name = createSchoolDto.name.toLowerCase();
      const school = await this.schoolSchemaModel.create(createSchoolDto)
      return school;
    } catch (error: any) {
      this.handleExceptions(error);
    }
  }
  findAll() {
    return this.schoolSchemaModel.find();
  }
  async findOne(term: string) {
    let school: School | any;
    //numberInList
    if (!isNaN(+term)) {
      school = await this.schoolSchemaModel.findOne({ numberInList: +term });
    }
    //mongoose id
    if ( !school &&isValidObjectId(+term)) {
      school = await this.schoolSchemaModel.findById(+term);
    }
    //name
    if (!school) {
      school = await this.schoolSchemaModel.findOne({ name: term.toLowerCase().trim() });
    }
    //exception
    if (!school) throw new NotFoundException(`"${term}" not found`);
    return school;
  }
  async update(term: string, update: UpdateSchoolDto) {
    const school = await this.findOne(term);
    if (update.name) {
      update.name = update.name.toLowerCase();
    }
    try {
      await school.updateOne(update, { new: true });
      return { ...school.toJSON(), ...update};
    } catch (error: any) {
      this.handleExceptions(error);
    }
  }

  async remove(term: string) {
    const { deletedCount } = await this.schoolSchemaModel.deleteOne({_id: term});
    if (deletedCount === 0) throw new NotFoundException(`School with id "${term}" not found`);  
    return 'OK';
  }
}
