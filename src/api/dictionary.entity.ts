import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:'dictionary'})
export class DictionaryEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({name: 'word', type:'text'})
    word: string;

    @Column({name: 'definition', type: 'text'})
    definition: string;

}