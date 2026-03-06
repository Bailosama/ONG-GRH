import { Injectable } from '@nestjs/common';
import { CreateDomaineActiviteDto } from './dto/create-domaine-activite.dto';
import { UpdateDomaineActiviteDto } from './dto/update-domaine-activite.dto';

@Injectable()
export class DomaineActiviteService {
  create(createDomaineActiviteDto: CreateDomaineActiviteDto) {
    return 'This action adds a new domaineActivite';
  }

  findAll() {
    return `This action returns all domaineActivite`;
  }

  findOne(id: number) {
    return `This action returns a #${id} domaineActivite`;
  }

  update(id: number, updateDomaineActiviteDto: UpdateDomaineActiviteDto) {
    return `This action updates a #${id} domaineActivite`;
  }

  remove(id: number) {
    return `This action removes a #${id} domaineActivite`;
  }
}
