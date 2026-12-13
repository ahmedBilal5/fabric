import CardContent from "@mui/material/CardContent";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, within } from "storybook/test";
import { FabricAlert } from "./FabricAlert";
import { FabricButton } from "./FabricButton";
import { FabricCard } from "./FabricCard";
import { FabricCheckbox } from "./FabricCheckbox";
import { FabricChip } from "./FabricChip";
import { FabricSwitch } from "./FabricSwitch";
import { FabricTabs } from "./FabricTabs";
import { FabricTextField } from "./FabricTextField/FabricTextField";

const TABS = [
  { value: "general", label: "General" },
  { value: "billing", label: "Billing" },
  { value: "members", label: "Members" },
];

/** A few components that show a theme's brand colors, font and surfaces together. */
function ThemePreview() {
  const [tab, setTab] = useState("general");
  return (
    <FabricCard variant="outlined" sx={{ maxWidth: 560 }}>
      <CardContent sx={{ display: "grid", gap: 2 }}>
        <FabricTabs aria-label="Workspace settings" tabs={TABS} value={tab} onChange={(_, v) => setTab(v)} />
        <FabricTextField label="Workspace name" defaultValue="Acme" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <FabricCheckbox label="Email me a weekly summary" defaultChecked />
          <FabricSwitch label="Public profile" defaultChecked />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <FabricChip label="Default" />
          <FabricChip label="Primary" color="primary" />
          <FabricChip label="Secondary" color="secondary" variant="outlined" />
        </div>
        <FabricAlert subVariant="runningInProgressInfo" title="Import in progress">
          About 2 minutes left.
        </FabricAlert>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <FabricButton variant="contained">Save changes</FabricButton>
          <FabricButton variant="outlined">Cancel</FabricButton>
          <FabricButton variant="contained" color="secondary">
            Invite
          </FabricButton>
          <FabricButton variant="text">Learn more</FabricButton>
        </div>
      </CardContent>
    </FabricCard>
  );
}

const meta: Meta<typeof ThemePreview> = {
  title: "Foundations/Theme Builder",
  component: ThemePreview,
  tags: ["test"],
};

export default meta;

/**
 * The preview in the Theming page's theme builder. In Storybook, switch the brand and mode in
 * the toolbar to see the sample themes.
 */
export const Preview: StoryObj<typeof ThemePreview> = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Save changes" })).toBeVisible();
    await expect(canvas.getByRole("textbox", { name: "Workspace name" })).toHaveValue("Acme");
  },
};
