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

  // Opaque token value stored by Better Auth
  @Column('text')
  value!: string

  @Column('timestamptz')
  expiresAt!: Date

  @CreateDateColumn()
  createdAt!: Date

  @UpdateDateColumn()
  updatedAt!: Date
}
