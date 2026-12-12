import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  type Relation,
} from 'typeorm';
import { Book } from '../books/book.entity.js';

@Entity('authors')
export class Author {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  name: string;

  @Column({ type: 'text', nullable: true })
  bio: string | null;

  @OneToMany(() => Book, (book: Book) => book.author)
  books: Relation<Book>[];
}