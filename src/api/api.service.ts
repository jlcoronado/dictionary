import { BadRequestException, Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DictionaryEntity } from './dictionary.entity';
import { Repository } from 'typeorm';
import { CreateWordDefinitionDto } from './api.dto';
import { IApiWordDefinitionResponse, ICreateWordDefinitionResponse, IGetWordDefinitionResponse } from './api.types';

@Injectable()
export class ApiService {
    private logger = new Logger(ApiService.name);
    constructor(
        @InjectRepository(DictionaryEntity)
        private readonly dictionaryRepository: Repository<DictionaryEntity>,
    ) {}


    /**
     * Method to get the definition of the given word
     * @param word string that should be searched in the dictionary
     * @returns all the words that include the given word
     */
    async getWordDefiniton(word: string): Promise<IApiWordDefinitionResponse> {
        this.logger.log(`client requested to get definitions with the word: ${word}`);
        if(word.length < 4) {
            throw new BadRequestException('Minimum 4 letter word is required');
        }
        // const wordsAndDefinitions = await this.dictionaryRepository.find({where: {word: Like(`%${word}%`)}});
        const wordsAndDefinitions: DictionaryEntity[] = await this.dictionaryRepository.createQueryBuilder('dictionary')
        .select('dictionary.*')
        .addSelect('dictionary.similarity(dictionary.word, :word)', 'sml')
        .where('dictionary.similarity(dictionary.word, :word) > :threshold', { word, threshold: 0.35 })
        .orderBy('sml', 'DESC')
        .setParameters({ word })
        .getRawMany();
        
        if(!wordsAndDefinitions.length) {
            throw new NotFoundException(`Word : ${word} not found in the dictionary`);
        }
        let response: IGetWordDefinitionResponse[]= [];
        wordsAndDefinitions.forEach((wad)=> {
            response.push({
                word: wad.word,
                headrick: wad.headrick ? this.parseDefinition(wad.headrick) : null,
                rae: wad.rae ? this.parseDefinition(wad.rae): null,
            });
        })
        return {wordsAndDefintions: response, count: response.length};
    }

    private parseDefinition(definition: string): string[] {
        // Ensure the string is in valid JSON array format
        const validJsonString = definition.replace(/'/g, '"');
        try {
            return JSON.parse(validJsonString);
        } catch (error) {
            console.error('Failed to parse definition string:', error);
            return [definition]; // Return the original string in an array if parsing fails
        }
    }

    /**
     * 
     * @param arg the array of words and definitions to store in the dictionary
     * @returns the message that the words are saved or not
     */
    async createWordDefinition(arg: CreateWordDefinitionDto[]): Promise<ICreateWordDefinitionResponse> {
        await this.dictionaryRepository.save(arg);
        return {message: 'word is successfully added to the dictionary'};
    }
}
