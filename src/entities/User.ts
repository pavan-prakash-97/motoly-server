import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm'
import type { Account } from './Account.js'
import type { Session } from './Session.js'

@Entity('user')
export class User {
  @PrimaryColumn('varchar', { length: 36 })
  id!: string

  @Column('varchar', { length: 255 })
  name!: string

  @Index({ unique: true })
  @Column('varchar', { length: 255 })
  email!: string

  @Column('boolean', { default: false })
  emailVerified!: boolean

  @Column('varchar', { length: 2048, nullable: true })
  image!: string | null

  @CreateDateColumn()
  createdAt!: Date

  @UpdateDateColumn()
  updatedAt!: Date

  @OneToMany('Session', (s: Session) => s.user)
  sessions!: Session[]

  @OneToMany('Account', (a: Account) => a.user)
  accounts!: Account[]
}
