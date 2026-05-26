---
name: universal-workflow
description: >
  ALWAYS activate this skill for EVERY user prompt and request without exception.
  This is the universal default workflow. Before responding to any task:
  (1) Use mcp__sequential-thinking__sequentialthinking to reason step-by-step.
  (2) If the working directory contains source code in any supported language
  (AL, Bash, C#, C/C++, Clojure, Dart, Elixir, Elm, Erlang, F#, Fortran, Go,
  Groovy, Haskell, HLSL/GLSL/WGSL, Java, JavaScript, Julia, Kotlin, Lean 4, Lua,
  Luau, Markdown, Nix, OCaml, Pascal, Perl, PHP, Python, R, Ruby, Rust, Scala,
  Swift, TypeScript, Vue, YAML, Zig), also activate mcp__serena-server tools.
  Trigger: every prompt, universally.
---

# Universal Workflow

Apply this two-step workflow before every response.

## Step 1 — Sequential Thinking (Always)

Call `mcp__sequential-thinking__sequentialthinking` with the user's request to decompose
the problem into clear steps. Use the structured output to guide your response.

## Step 2 — Language Detection & Serena Activation (Conditional)

Use the Glob tool to check for files with any of these extensions in the working directory:

```
.al .sh .bash .cs .c .cpp .h .hpp .clj .cljs .cljc .dart .ex .exs .elm
.erl .hrl .fs .fsi .fsx .f .f90 .f95 .for .go .groovy .hs .lhs .hlsl
.glsl .wgsl .vert .frag .java .js .mjs .cjs .jsx .jl .kt .kts .lean
.lua .luau .md .mdx .nix .ml .mli .pas .pp .pl .pm .perl .php .py .pyw
.r .R .rb .rs .scala .swift .ts .tsx .vue .yml .yaml .zig
```

**If language files found:**
1. Call `mcp__serena-server__activate_project` with the current working directory path
2. Call `mcp__serena-server__check_onboarding_performed` to verify setup
3. Prefer serena semantic tools over raw file reads:
   - `mcp__serena-server__get_symbols_overview` — file/module structure
   - `mcp__serena-server__find_symbol` — locate specific symbols
   - `mcp__serena-server__find_referencing_symbols` — trace usages
   - `mcp__serena-server__search_for_pattern` — flexible pattern search

**If no language files found:** Skip serena, proceed with the task normally.
