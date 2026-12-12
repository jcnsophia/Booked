import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthorsService } from '../authors/authors.service.js';
import { CategoriesService } from '../categories/categories.service.js';
import { Book } from './book.entity.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly booksRepository: Repository<Book>,
    private readonly authorsService: AuthorsService,
    private readonly categoriesService: CategoriesService,
  ) {}

  async create(dto: CreateBookDto) {
    await this.authorsService.findOne(dto.authorId);
    await this.categoriesService.findOne(dto.categoryId);

    const existingIsbn = await this.booksRepository.findOne({
      where: { isbn: dto.isbn },
    });
    if (existingIsbn) {
      throw new ConflictException(`Book with ISBN ${dto.isbn} already exists`);
    }

    const totalCopies = dto.totalCopies ?? 1;
    const availableCopies = dto.availableCopies ?? totalCopies;
    if (availableCopies > totalCopies) {
      throw new BadRequestException(
        'availableCopies cannot exceed totalCopies',
      );
    }

    const book = this.booksRepository.create({
      title: dto.title,
      isbn: dto.isbn,
      totalCopies,
      availableCopies,
      authorId: dto.authorId,
      categoryId: dto.categoryId,
    });
    const saved = await this.booksRepository.save(book);
    return this.findOne(saved.id);
  }

  findAll() {
    return this.booksRepository.find({
      relations: { author: true, category: true },
    });
  }

  async findOne(id: number) {
    const book = await this.booksRepository.findOne({
      where: { id },
      relations: { author: true, category: true },
    });
    if (!book) throw new NotFoundException(`Book #${id} not found`);
    return book;
  }

  async update(id: number, dto: UpdateBookDto) {
    const book = await this.findOne(id);

    if (dto.authorId !== undefined) {
      await this.authorsService.findOne(dto.authorId);
    }
    if (dto.categoryId !== undefined) {
      await this.categoriesService.findOne(dto.categoryId);
    }
    if (dto.isbn && dto.isbn !== book.isbn) {
      const existingIsbn = await this.booksRepository.findOne({
        where: { isbn: dto.isbn },
      });
      if (existingIsbn) {
        throw new ConflictException(`Book with ISBN ${dto.isbn} already exists`);
      }
    }

    const nextTotal = dto.totalCopies ?? book.totalCopies;
    const nextAvailable = dto.availableCopies ?? book.availableCopies;
    if (nextAvailable > nextTotal) {
      throw new BadRequestException(
        'availableCopies cannot exceed totalCopies',
      );
    }

    Object.assign(book, dto);
    await this.booksRepository.save(book);
    return this.findOne(id);
  }

  async remove(id: number) {
    const book = await this.findOne(id);
    await this.booksRepository.remove(book);
    return { deleted: true, id };
  }
}