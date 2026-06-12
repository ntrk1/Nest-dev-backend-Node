import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SchoolService } from './school.service';
import { CreateSchoolDto } from './dto/create-school.dto';
import { UpdateSchoolDto } from './dto/update-school.dto';
import { ParseMongoIdPipe } from '../common/pipes/parse-mongo-id.pipe';

@Controller('school')
export class SchoolController {
  constructor(private readonly schoolService: SchoolService) {}

  @Post()
  create(@Body() createSchoolDto: CreateSchoolDto) {
    return this.schoolService.create(createSchoolDto);
  }

  @Get()
  findAll() {
    return this.schoolService.findAll();
  }

  @Get(':term')
  findOne(@Param('term') term: string) {
    return this.schoolService.findOne(term);
  }

  @Patch(':term')
  update(@Param('term') term: string, @Body() updateSchoolDto: UpdateSchoolDto) {
    return this.schoolService.update(term, updateSchoolDto);
  }

  @Delete(':term')
  remove(@Param('term', ParseMongoIdPipe) term: string) {
    return this.schoolService.remove(term);
  }
}
