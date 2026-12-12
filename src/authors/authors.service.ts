import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Author } from './author.entity.js';
import { CreateAuthorDto } from './dto/create-author.dto.js';
import { UpdateAuthorDto } from './dto/update-author.dto.js';

@Injectable()
export class AuthorsService {
  constructor(
    @InjectRepository(Author)
    private readonly authorsRepository: Repository<Author>,
  ) {}

  create(dto: CreateAuthorDto) {
    const author = this.authorsRepository.create(dto);
    return this.authorsRepository.save(author);
  }

  findAll() {
    return this.authorsRepository.find();
  }

  async findOne(id: number) {
    const author = await this.authorsRepository.findOne({ where: { id } });
    if (!author) throw new NotFoundException(`Author #${id} not found`);
    return author;
  }

  async update(id: number, dto: UpdateAuthorDto) {
    const author = await this.findOne(id);
    Object.assign(author, dto);
    return this.authorsRepository.save(author);
  }

  async remove(id: number) {
    const author = await this.findOne(id);
    await this.authorsRepository.remove(author);
    return { deleted: true, id };
  }
}