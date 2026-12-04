# Contributing

Thanks for helping out. Issues and pull requests are welcome.

## Setup

You need Node.js 26 and pnpm. With Corepack (`corepack enable`), the pinned pnpm version is used automatically.

```sh
pnpm install
pnpm dev
```

`pnpm install` also sets up a pre-commit hook that formats and lints the files you stage.

Before opening a pull request, run:

```sh
pnpm check   # formatting, lint, types, unused code, theme contrast and adapter tests
pnpm build
```

`pnpm format` fixes formatting. CI runs the same checks, plus CodeQL and a review of new dependencies.

## Adding a theme

Every theme is one JSON file in `packages/themes/themes/`, with a `dark` and a `light` variant. The format is defined in `packages/themes/src/schema.ts`.

1. **Brand theme:** add a seed (id, name, brand color) to `seeds` in `packages/themes/scripts/derive.ts`, then run `pnpm --filter @skins/themes derive`. You can then fine-tune the generated JSON by hand.
   **Classic theme:** add its published palette to `classics` in the same script. Only add themes whose license allows it, and credit them in [CREDITS.md](CREDITS.md).
2. Register the file in `packages/themes/src/index.ts`.
3. For a brand, add its badge to `apps/web/lib/brands.ts` (logos come from Simple Icons).
4. Run `pnpm check:themes`. Every text color must reach a 4.5:1 contrast ratio on every surface it sits on.

Brand themes are "inspired by" the brand: don't copy official assets beyond the logo badge, and keep the disclaimer in mind.

## Adding a tool

Each tool has a converter in `packages/themes/src/adapters/` that turns a theme into that tool's file format and says where it goes. Add yours to `adapters/index.ts`, extend `scripts/test-adapters.ts` to check its output, and add a preview in `apps/web/components/preview/`. Please link the tool's official theme documentation in the converter.

## Pull requests

- Keep pull requests focused on one change.
- Include a screenshot for visual changes.
- Previews never use bold or italic text, to match the tools they mimic.

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
