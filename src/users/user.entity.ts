import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  name: string;

  @Column({ length: 180, unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column({ length: 30, default: 'USER' })
  role: string;

  @CreateDateColumn()
  createdAt: Date;
}