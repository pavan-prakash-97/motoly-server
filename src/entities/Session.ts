import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm'
import type { User } from './User.ts'

@Entity('session')
export class Session {
  @PrimaryColumn('varchar', { length: 36 })
  id!: string

  @Index({ unique: true })
  @Column('varchar', { length: 512 })
  token!: string

  @Column('timestamptz')
  expiresAt!: Date

  @Column('varchar', { length: 512, nullable: true })
  ipAddress!: string | null

  @Column('text', { nullable: true })
  userAgent!: string | null

  @Index()
  @Column('varchar', { length: 36 })
  userId!: string

  @ManyToOne('User', (u: User) => u.sessions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date
}
