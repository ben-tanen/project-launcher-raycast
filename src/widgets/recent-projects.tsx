import {
  Action,
  ActionPanel,
  environment,
  getPreferenceValues,
  Icon,
  launchCommand,
  LaunchType,
  Widget,
} from "@raycast/api";
import fs from "fs";
import { loadConfig, loadRecency, sortProjectsByRecency } from "../config";

// Diagnostic: confirm the widget sees the same support dir as the command (recency.json lives there)
fs.appendFileSync(
  "/tmp/project-launcher.log",
  `${new Date().toISOString()} [widget] supportPath=${environment.supportPath}\n`,
);

function timeAgo(iso: string): string {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

export default function RecentProjects() {
  const { count } = getPreferenceValues<{ count: string }>();
  const recency = loadRecency();

  // Only projects that have actually been opened, most recent first
  const recent = sortProjectsByRecency(loadConfig().projects)
    .filter((p) => recency[p.id])
    .slice(0, Number(count) || 3);

  const openLauncher = (projectId?: string) =>
    launchCommand({
      name: "open-project",
      type: LaunchType.UserInitiated,
      context: projectId ? { projectId } : undefined,
    });

  return (
    <Widget.List
      isLoading={false}
      layout={Widget.List.Layout.Rows}
      actions={
        <ActionPanel>
          <Action
            title="Open Project Launcher"
            icon={Icon.MagnifyingGlass}
            onAction={() => openLauncher()}
          />
        </ActionPanel>
      }
    >
      <Widget.EmptyState
        title="No recent projects"
        subtitle="Open one from Project Launcher"
      />
      {recent.map((project) => (
        <Widget.List.Item
          key={project.id}
          id={project.id}
          title={project.name}
          icon={project.icon || Icon.Folder}
          accessories={[{ text: timeAgo(recency[project.id]) }]}
          actions={
            <ActionPanel>
              <Action
                title="Show Actions"
                icon={Icon.ArrowRight}
                onAction={() => openLauncher(project.id)}
              />
            </ActionPanel>
          }
        />
      ))}
    </Widget.List>
  );
}
