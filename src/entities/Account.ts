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

@Entity('account')
@Index('uq_account_provider', ['providerId', 'accountId'], { unique: true })
export class Account {
  @PrimaryColumn('varchar', { length: 36 })
  id!: string

  // The provider's own user identifier (e.g. Google sub, GitHub id)
  @Column('varchar', { length: 512 })
  accountId!: string

  // e.g. "google", "github", "credential"
  @Column('varchar', { length: 64 })
  providerId!: string

  @Index()
  @Column('varchar', { length: 36 })
  userId!: string

  @ManyToOne('User', (u: User) => u.accounts, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User

  @Column('text', { nullable: true })
  accessToken!: string | null

  @Column('text', { nullable: true })
  refreshToken!: string | null

  @Column('text', { nullable: true })
  idToken!: string | null

  @Column('timestamptz', { nullable: true })
  accessTokenExpiresAt!: Date | null

  @Column('timestamptz', { nullable: true })
  refreshTokenExpiresAt!: Date | null

  @Column('text', { nullable: true })
  scope!: string | null

  // Argon2/bcrypt hash — only set for the "credential" provider
  @Column('text', { nullable: true })
  password!: string | null

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date
}
