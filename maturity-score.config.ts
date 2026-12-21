// How mature the plugin is: `pnpm maturity-score`. The levels are shared by every library, in
// @arnaud-zg/configs. Explained in docs/contributing/reference.md#the-maturity-score.
import library from "@arnaud-zg/configs/maturity-score/library.json" with { type: "json" };
import * as changesets from "@maturity-score/changesets";
import { conventionalCommit, git } from "@maturity-score/git";
import * as github from "@maturity-score/github";
import * as npm from "@maturity-score/npm";
import { badgeSvg, defineGame, leaderboard, levelsFrom, workspacePackages } from "maturity-score";

export default defineGame({
  subjects: workspacePackages(),
  levels: levelsFrom(library, { ...changesets, ...github, ...npm }),
  outputs: [badgeSvg(), leaderboard()],
  versionControl: git({ commitMessage: conventionalCommit({ scope: "repo" }) }),
  pullRequests: github.githubPullRequests(),
});
