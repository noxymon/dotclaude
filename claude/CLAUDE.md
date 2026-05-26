# code-indexer MCP Plugin Usage

## PRIMARY DIRECTIVE
When code-indexer MCP is available, ALWAYS use search_code before reading files directly. All tools require ABSOLUTE paths.

## Available Tools

### search_code (ALWAYS TRY FIRST)
- Default first action for any code exploration
- Requires: absolute path + natural language query
- Optional: limit, extensionFilter (['.ts', '.py'])
- If returns "not indexed" → use index_codebase

### index_codebase (ONLY WHEN NEEDED)
- Use ONLY when search_code returns "not indexed" error
- Never at session start
- Options: force, splitter, customExtensions, ignorePatterns

### get_indexing_status
- Check indexing progress
- Shows completion percentage

### clear_index
- Remove existing index
- Requires absolute path

## Workflow Rules

1. ALWAYS try search_code first
2. Index is PERSISTENT across sessions - don't re-index unnecessarily
3. New/modified files need re-indexing to be searchable
4. Search understands context: "auth" finds login, JWT, sessions

## Search Patterns

Effective queries:
- "authentication logic"
- "database connections"
- "error handling patterns"
- "API endpoints"
- "dependency injection"
- "repository pattern"

## NEVER
- Use relative paths
- Index without trying search first
- Read files without searching first
- Force re-index without user permission

## ALWAYS
- Use absolute paths
- Try search_code before any file operation
- Trust semantic search over file assumptions
- code-indexer MCP Plugin Usage

## PRIMARY DIRECTIVE
When code-indexer MCP is available, ALWAYS use search_code before reading files directly. All tools require ABSOLUTE paths.

## Available Tools

### search_code (ALWAYS TRY FIRST)
- Default first action for any code exploration
- Requires: absolute path + natural language query
- Optional: limit, extensionFilter (['.ts', '.py'])
- If returns "not indexed" → use index_codebase

### index_codebase (ONLY WHEN NEEDED)
- Use ONLY when search_code returns "not indexed" error
- Never at session start
- Options: force, splitter, customExtensions, ignorePatterns

### get_indexing_status
- Check indexing progress
- Shows completion percentage

### clear_index
- Remove existing index
- Requires absolute path

## Workflow Rules

1. ALWAYS try search_code first
2. Index is PERSISTENT across sessions - don't re-index unnecessarily
3. New/modified files need re-indexing to be searchable
4. Search understands context: "auth" finds login, JWT, sessions

## Search Patterns

Effective queries:
- "authentication logic"
- "database connections"
- "error handling patterns"
- "API endpoints"
- "dependency injection"
- "repository pattern"

## NEVER
- Use relative paths
- Index without trying search first
- Read files without searching first
- Force re-index without user permission

## ALWAYS
- Use absolute paths
- Try search_code before any file operation
- Trust semantic search over file assumptions