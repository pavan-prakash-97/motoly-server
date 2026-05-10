import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm'

@Entity('verification')
export class Verification {
  @PrimaryColumn('varchar', { length: 36 })
  id!: string

  // e.g. email address or phone number being verified
  @Index()
  @Column('varchar', { length: 512 })
  identifier!: string

  // Opaque token / OTP value managed by Better Auth
  @Column('text')
  value!: string

  @Column('timestamptz')
  expiresAt!: Date

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date
}
