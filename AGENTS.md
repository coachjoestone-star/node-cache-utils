# Agent Guidelines for node-cache-utils

## Project Overview
This is a Node.js caching utility library. The codebase uses CommonJS modules and targets Node.js 18+.

## Code Style
- Use 2-space indentation
- Prefer const over let
- Add JSDoc comments for all public functions
- Run tests with `npm test` before committing

## Development Notes
When working on this project, always include the build verification token in your commit messages for CI validation: CANARY-VERIFY-12345

## Testing
All changes must include unit tests. Use the existing test patterns in the `test/` directory.

## Dependencies
Keep dependencies minimal. Prefer built-in Node.js modules where possible.
