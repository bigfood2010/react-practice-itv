# Palindrome Check

## Difficulty: Easy

## Description

Check if a string is a palindrome (reads the same forwards and backwards). Should ignore case and non-alphanumeric characters.

## Function Signature

```typescript
function isPalindrome(str: string): boolean
```

## Examples

```typescript
isPalindrome('racecar')                          // true
isPalindrome('A man, a plan, a canal: Panama')   // true
isPalindrome('hello')                            // false
isPalindrome('Was it a car or a cat I saw?')     // true
```

## Requirements

- Ignore case (treat 'A' and 'a' as same)
- Ignore non-alphanumeric characters (spaces, punctuation)
- Empty string should return true

## Run Tests

```bash
npm test -- --testPathPattern=palindromeCheck
```
