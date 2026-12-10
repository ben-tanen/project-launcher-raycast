/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `open-project` command */
  export type OpenProject = ExtensionPreferences & {
  /** Config Editor - Command used to open the config file (e.g. subl, code, nano, open) */
  "configEditor": string
}
}

declare namespace Preferences {
  namespace Widgets {
    export type RecentProjects = ExtensionPreferences & {
  /** Number of Projects - How many recent projects to show */
  "count": "2" | "3" | "5"
}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `open-project` command */
  export type OpenProject = {}
}

