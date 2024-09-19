import { Column, Entity, Index, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({schema: 'dictionary', name:'dictionary'})
export class DictionaryEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @PrimaryColumn({ name: 'node_id', type: 'text'})
    nodeId: string;

    @Index('word_idx',{unique: false}) 
    @Column({name: 'word', type:'text'})
    word: string;

    @Column({name: 'headrick', type: 'text', nullable: true})
    headrick: string;

    @Column({name: 'rae', type: 'text', nullable: true})
    rae: string;

    @Column({ name: 'createdAt', default: () => 'now()' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updatedAt' })
    updatedAt: Date;
}