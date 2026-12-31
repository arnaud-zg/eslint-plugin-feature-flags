// How this repository releases the plugin: `pnpm release` opens the release PR, then publishes.
import { changesetsVersioning, headings, lines, presets } from "@shiplane/changesets";
import { gitSourceControl } from "@shiplane/git";
import {
  gitHubActionsCiPipeline,
  gitHubCodeHost,
  releaseCommentPresets,
  releaseComments,
} from "@shiplane/github";
import { npmPackageRegistry } from "@shiplane/npm";
import { defineRelease, publishedPackage, releaseFlow } from "shiplane";

const sourceControl = gitSourceControl();
const codeHost = gitHubCodeHost();

export default defineRelease({
  flow: releaseFlow({
    sourceControl,
    codeHost,
    ciPipeline: gitHubActionsCiPipeline(),
    // Release notes: one line per change, with a link to its PR.
    versioning: changesetsVersioning({
      line: lines.compact,
      thanks: presets.none,
      headings: headings.impact,
    }),
  }),
  // Follow the ship.yml run each release starts until it ends.
  watch: true,
  modules: [publishedPackage({ packageRegistry: npmPackageRegistry() })],
  // Test versions first, as many steps as a change needs, then npm's latest for everybody.
  releasePath: [
    { name: "nightly", optional: true, autoRelease: true },
    { name: "alpha", optional: true, autoRelease: true },
    { name: "beta", optional: true, autoRelease: true },
    { name: "rc", optional: true, autoRelease: true },
    { name: "production", autoRelease: true },
  ],
  // Built before it publishes: npm gets what this commit holds, not an older dist.
  prepare: "pnpm --filter ./{dir} build",
  features: [
    // Once a version is released, each PR it holds gets one comment saying so.
    releaseComments({
      codeHost,
      sourceControl,
      comment: releaseCommentPresets.standard,
      // One comment per PR for its test versions, edited at each step, then a new one at production.
      // Issues only hear at production. Remove a step to silence it.
      commentOnReleasesTo: ["nightly", "alpha", "beta", "rc", "production"],
    }),
  ],
});
