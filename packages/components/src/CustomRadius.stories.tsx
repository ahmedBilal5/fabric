import { createFabricTheme } from "@fabric-kit/theme";
import CardContent from "@mui/material/CardContent";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { FabricAlert } from "./FabricAlert";
import { FabricButton } from "./FabricButton";
import { FabricCard } from "./FabricCard";
import { FabricSwitch } from "./FabricSwitch";
import { FabricTag } from "./FabricTag";
import { FabricTextField } from "./FabricTextField/FabricTextField";
import { FabricToggleButtonGroup } from "./FabricToggleButtonGroup";

/** Components drawn with the story's theme. Each story sets `shape.borderRadius` through `parameters.fabricTheme`. */
function Corners() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
        <FabricCard variant="outlined">
          <CardContent>Plan renews on May 1.</CardContent>
        </FabricCard>
        <FabricTextField label="Company" defaultValue="Acme" />
        <FabricAlert subVariant="completeSuccess" title="Payment received">
          Thanks for your order.
        </FabricAlert>
        <FabricToggleButtonGroup
          aria-label="Billing period"
          value="month"
          items={[
            { value: "month", label: "Monthly" },
            { value: "year", label: "Yearly" },
          ]}
        />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <FabricButton variant="contained">Upgrade</FabricButton>
          <FabricTag label="Paid" />
          <FabricSwitch label="Auto-renew" defaultChecked />
        </div>
      </div>
  );
}

const meta: Meta<typeof Corners> = {
  title: "Foundations/Custom Radius",
  component: Corners,
  tags: ["test"],
};

export default meta;

type Story = StoryObj<typeof Corners>;

const radiusOf = (el: Element | null) => {
  if (!el) throw new Error("Element not found");
  return getComputedStyle(el).borderTopLeftRadius;
};

/** Reads each component's corner. The card, text field and toggle group use `lg`; the button and alert use `md`. */
function corners(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  return {
    button: radiusOf(canvas.getByRole("button", { name: "Upgrade" })),
    card: radiusOf(canvasElement.querySelector(".MuiCard-root")),
    input: radiusOf(canvasElement.querySelector(".MuiOutlinedInput-root")),
    alert: radiusOf(canvasElement.querySelector(".MuiAlert-root")),
    toggleGroup: radiusOf(canvas.getByRole("group", { name: "Billing period" })),
    switchTrack: radiusOf(canvasElement.querySelector(".MuiSwitch-track")),
  };
}

/** Fabric's default base of 4px: corners match the `radii` tokens, as before the scale. */
export const Default: Story = {
  parameters: { fabricTheme: createFabricTheme({ shape: { borderRadius: 4 } }) },
  play: async ({ canvasElement }) => {
    await expect(corners(canvasElement)).toEqual({
      button: "4px",
      card: "8px",
      input: "8px",
      alert: "4px",
      toggleGroup: "8px",
      switchTrack: "9999px",
    });
  },
};

/** A base of 12px: every corner scales by 3, and the switch track stays a pill. */
export const Rounded: Story = {
  parameters: { fabricTheme: createFabricTheme({ shape: { borderRadius: 12 } }) },
  play: async ({ canvasElement }) => {
    await expect(corners(canvasElement)).toEqual({
      button: "12px",
      card: "24px",
      input: "24px",
      alert: "12px",
      toggleGroup: "24px",
      switchTrack: "9999px",
    });
  },
};

/** A base of 0: square corners everywhere except pills. */
export const Square: Story = {
  parameters: { fabricTheme: createFabricTheme({ shape: { borderRadius: 0 } }) },
  play: async ({ canvasElement }) => {
    await expect(corners(canvasElement)).toEqual({
      button: "0px",
      card: "0px",
      input: "0px",
      alert: "0px",
      toggleGroup: "0px",
      switchTrack: "9999px",
    });
  },
};
