import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Entity({schema: 'dictionary', name:'dictionary'})
export class DictionaryEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @Index('word_idx',{unique: false}) 
    @Column({name: 'word', type:'text'})
    word: string;

    @Column({name: 'definition', type: 'text'})
    definition: string;

}