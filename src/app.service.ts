import { Injectable, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { createHash } from 'crypto';
import { StringAnalysis, StringProperties } from './entities';

@Injectable()
export class AppService {
  private strings: Map<string, StringAnalysis> = new Map();

  create(value: string): StringAnalysis {
    if (typeof value !== 'string') {
      throw new BadRequestException('Request body must include a string field "value"');
    }

    const properties = this.analyzeString(value);
    const existingString = this.strings.get(value);

    if (existingString) {
      throw new ConflictException('String already exists in the system');
    }

    const stringAnalysis: StringAnalysis = {
      id: properties.sha256_hash,
      value,
      properties,
      created_at: new Date().toISOString(),
    };

    this.strings.set(value, stringAnalysis);
    return stringAnalysis;
  }

  findOne(value: string): StringAnalysis {
    const stringAnalysis = this.strings.get(value);
    if (!stringAnalysis) {
      throw new NotFoundException('String does not exist in the system');
    }
    return stringAnalysis;
  }

  findAll(filters?: {
    is_palindrome?: boolean;
    min_length?: number;
    max_length?: number;
    word_count?: number;
    contains_character?: string;
  }): { data: StringAnalysis[]; count: number; filters_applied: any } {

    let results = Array.from(this.strings.values());

    if (filters) {
      if (filters.is_palindrome !== undefined) {
        results = results.filter(
          (s) => s.properties.is_palindrome === filters.is_palindrome,
        );
      }

      if (filters.min_length !== undefined) {
        results = results.filter((s) => s.properties.length >= filters.min_length!);
      }

      if (filters.max_length !== undefined) {
        results = results.filter((s) => s.properties.length <= filters.max_length!);
      }
 
      if (filters.word_count !== undefined) {
        results = results.filter((s) => s.properties.word_count === filters.word_count!);
      }

      if (filters.contains_character !== undefined) {
        results = results.filter((s) =>
          s.value.toLowerCase().includes(filters.contains_character!.toLowerCase()),
        );
      }
    }

    return {
      data: results,
      count: results.length,
      filters_applied: filters || {},
    };
  }

  delete(value: string): void {
    const exists = this.strings.has(value);
    if (!exists) {
      throw new NotFoundException('String does not exist in the system');
    }
    this.strings.delete(value);
  }

  private analyzeString(value: string): StringProperties {
    if (typeof value !== 'string') {
      throw new BadRequestException('Value must be a string');
    }
    const length = value.length;
    const is_palindrome = this.isPalindrome(value);
    const unique_characters = new Set(value).size;
    const word_count = value.trim().split(/\s+/).filter(Boolean).length;
    const sha256_hash = createHash('sha256').update(value).digest('hex');
    const character_frequency_map = this.getCharacterFrequency(value);

    return {
      length,
      is_palindrome,
      unique_characters,
      word_count,
      sha256_hash,
      character_frequency_map,
    };
  }

  private isPalindrome(str: string): boolean {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
  }

  private getCharacterFrequency(str: string): Record<string, number> {
    const frequency: Record<string, number> = {};
    for (const char of str) {
      frequency[char] = (frequency[char] || 0) + 1;
    }
    return frequency;
  }
}