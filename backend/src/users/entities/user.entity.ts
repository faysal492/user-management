import { 
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn 
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({ type: 'varchar', length:100 })
  firstName: string;

  @Column({ type: 'varchar', length:100 })
  lastName: string;
  
  @Column({ type: 'varchar', length:255, unique: true })
  email: string;

  @Column({ type: 'varchar', length:20, nullable: true })
  phone: string;

  @Column({ type: 'varchar', length:20, default: 'active' })
  status: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
