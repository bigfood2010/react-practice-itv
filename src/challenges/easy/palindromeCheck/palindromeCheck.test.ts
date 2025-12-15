import { describe, it, expect } from 'vitest';
import { isPalindrome } from './palindromeCheck';

describe('isPalindrome', () => {
    it('should return true for simple palindrome', () => {
        expect(isPalindrome('racecar')).toBe(true);
    });

    it('should return true for single character', () => {
        expect(isPalindrome('a')).toBe(true);
    });

    it('should return true for empty string', () => {
        expect(isPalindrome('')).toBe(true);
    });

    it('should return false for non-palindrome', () => {
        expect(isPalindrome('hello')).toBe(false);
    });

    it('should ignore case', () => {
        expect(isPalindrome('RaceCar')).toBe(true);
    });

    it('should ignore spaces', () => {
        expect(isPalindrome('race car')).toBe(true);
    });

    it('should handle complex palindrome with punctuation', () => {
        expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
    });

    it('should handle numbers', () => {
        expect(isPalindrome('12321')).toBe(true);
    });

    it('should handle mixed letters and numbers', () => {
        expect(isPalindrome('A1B2B1A')).toBe(true);
    });

    it('should return false for almost palindrome', () => {
        expect(isPalindrome('abcde')).toBe(false);
    });

    it('should handle special characters only', () => {
        expect(isPalindrome('.,!@#')).toBe(true);
    });

    it('should handle "Was it a car or a cat I saw?"', () => {
        expect(isPalindrome('Was it a car or a cat I saw?')).toBe(true);
    });

    it('should return true for "madam"', () => {
        expect(isPalindrome('madam')).toBe(true);
    });

    it('should return true for "noon"', () => {
        expect(isPalindrome('noon')).toBe(true);
    });
});
