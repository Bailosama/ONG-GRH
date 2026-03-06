import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PersonneService } from './personne.service';
import { CreatePersonneDto } from './dto/create-personne.dto';
import { UpdatePersonneDto } from './dto/update-personne.dto';
import { SearchPersonneDto } from './dto/search-personne.dto';
import { LinkUserDto } from './dto/link-user.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';

@Controller('personne')
export class PersonneController {
  constructor(private readonly personneService: PersonneService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createPersonneDto: CreatePersonneDto) {
    return this.personneService.create(createPersonneDto);
  }

  @Get()
  findAll(@Query() query: SearchPersonneDto) {
    return this.personneService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.personneService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePersonneDto: UpdatePersonneDto) {
    return this.personneService.update(id, updatePersonneDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.personneService.remove(id);
  }

  @Post(':id/link-user')
  linkUser(@Param('id') id: string, @Body() dto: LinkUserDto) {
    return this.personneService.linkUser(id, dto.userId);
  }
}
