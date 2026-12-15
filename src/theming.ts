// `useTheme` for the manager UI, compatible with Storybook 10 and 11.
//
// At runtime both versions map `storybook/theming` to the manager's emotion theming global,
// which provides `useTheme`. Storybook 11 however types `storybook/theming` with only the
// Node-side `create` API and moved the emotion typings to `storybook/theming/emotion` – an
// entry point Storybook 10 does not have. So: import the value from `storybook/theming`
// (works in both) and take only its type from `storybook/theming/emotion`.
import * as theming from 'storybook/theming';
import type { useTheme as UseTheme } from 'storybook/theming/emotion';

export const useTheme = (theming as unknown as { useTheme: typeof UseTheme }).useTheme;
