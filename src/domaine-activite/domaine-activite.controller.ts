import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DomaineActiviteService } from './domaine-activite.service';
import { CreateDomaineActiviteDto } from './dto/create-domaine-activite.dto';
import { UpdateDomaineActiviteDto } from './dto/update-domaine-activite.dto';

@Controller('domaine-activite')
export class DomaineActiviteController {
  constructor(private readonly domaineActiviteService: DomaineActiviteService) {}

  @Post()
  create(@Body() createDomaineActiviteDto: CreateDomaineActiviteDto) {
    return this.domaineActiviteService.create(createDomaineActiviteDto);
  }

  @Get()
  findAll() {
    return this.domaineActiviteService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.domaineActiviteService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDomaineActiviteDto: UpdateDomaineActiviteDto) {
    return this.domaineActiviteService.update(+id, updateDomaineActiviteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.domaineActiviteService.remove(+id);
  }
}
