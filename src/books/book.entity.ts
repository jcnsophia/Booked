import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  type Relation,
} from 'typeorm';
import type { Author } from '../authors/author.entity.js';
import type { Category } from '../categories/category.entity.js';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  title: string;

  @Column({ length: 32, unique: true })
  isbn: string;

  @Column({ type: 'int', default: 1 })
  totalCopies: number;

  @Column({ type: 'int', default: 1 })
  availableCopies: number;

  @ManyToOne('Author', 'books', {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'authorId' })
  author: Relation<Author>;

  @Column()
  authorId: number;

  @ManyToOne('Category', 'books', {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'categoryId' })
  category: Relation<Category>;

  @Column()
  categoryId: number;
}