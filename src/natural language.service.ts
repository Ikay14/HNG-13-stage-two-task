import { Injectable, BadRequestException, UnprocessableEntityException } from '@nestjs/common';

@Injectable()
export class NaturalLanguageService {
  parseQuery(query: string): any {
    const lowerQuery = query.toLowerCase();
    const filters: any = {};

    // Parse palindrome
    if (lowerQuery.includes('palindrom')) {
      filters.is_palindrome = true;
    }

    // Parse word count
    if (lowerQuery.includes('single word')) {
      filters.word_count = 1;
    } else if (lowerQuery.includes('two word')) {
      filters.word_count = 2;
    } else if (lowerQuery.includes('three word')) {
      filters.word_count = 3;
    }

    // Parse length constraints
    const longerThanMatch = lowerQuery.match(/longer than (\d+)/);
    if (longerThanMatch) {
      filters.min_length = parseInt(longerThanMatch[1]) + 1;
    }

    const shorterThanMatch = lowerQuery.match(/shorter than (\d+)/);
    if (shorterThanMatch) {
      filters.max_length = parseInt(shorterThanMatch[1]) - 1;
    }

    const atLeastMatch = lowerQuery.match(/at least (\d+) characters?/);
    if (atLeastMatch) {
      filters.min_length = parseInt(atLeastMatch[1]);
    }

    const atMostMatch = lowerQuery.match(/at most (\d+) characters?/);
    if (atMostMatch) {
      filters.max_length = parseInt(atMostMatch[1]);
    }

    // Parse character containment
    const containsLetterMatch = lowerQuery.match(/contain(?:ing|s)? (?:the )?letter ([a-z])/);
    if (containsLetterMatch) {
      filters.contains_character = containsLetterMatch[1];
    }

    const firstVowelMatch = lowerQuery.match(/first vowel/);
    if (firstVowelMatch) {
      filters.contains_character = 'a';
    }

    // Check if we parsed anything
    if (Object.keys(filters).length === 0) {
      throw new BadRequestException('Unable to parse natural language query');
    }

    // Check for conflicting filters
    if (filters.min_length && filters.max_length && filters.min_length > filters.max_length) {
      throw new UnprocessableEntityException('Query parsed but resulted in conflicting filters');
    }

    return filters;
  }
}