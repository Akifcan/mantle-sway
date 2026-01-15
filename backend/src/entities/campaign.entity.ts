import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'sway_campaign'})
export class Campaign {
    @PrimaryGeneratedColumn()
    id: number

    @Column({unique: true})
    transaction: string

    @Column()
    chainId: string

    @Column({name: 'created_wallet'})
    createdWallet: string

    @CreateDateColumn({name: 'created_at'})
    createdAt: Date
}