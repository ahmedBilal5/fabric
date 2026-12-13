import { FabricText } from "@fabric-kit/primitives";
import { createFabricTheme } from "@fabric-kit/theme";
import CardContent from "@mui/material/CardContent";
import { ThemeProvider } from "@mui/material/styles";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { FabricAlert } from "./FabricAlert";
import { FabricAvatar } from "./FabricAvatar";
import { FabricButton } from "./FabricButton";
import { FabricCard } from "./FabricCard";
import { FabricCardHeader } from "./FabricCard/FabricCardHeader";
import { FabricCardRows } from "./FabricCard/FabricCardRows";
import { FabricCheckbox } from "./FabricCheckbox";
import { FabricListItemSimple } from "./FabricListItemSimple";
import { FabricStepper } from "./FabricStepper";
import { FabricTabs } from "./FabricTabs";

const FONT = "Georgia, 'Times New Roman', serif";
const georgia = createFabricTheme({ typography: { fontFamily: FONT } });

/** Components drawn with a theme whose `typography.fontFamily` is Georgia. */
function CustomFont() {
  return (
    <ThemeProvider theme={georgia}>
      <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
        <FabricText textVariant="headingSm">Billing</FabricText>
        <FabricText textVariant="bodyMd">Manage plans and invoices.</FabricText>
        <FabricCard variant="outlined">
          <FabricCardHeader title="Plan" subheader="Renews on May 1" />
          <CardContent>
            <FabricCardRows
              rows={[
                { label: "Seats", value: "12" },
                { label: "Total", value: "$240", emphasized: true },
              ]}
            />
          </CardContent>
        </FabricCard>
        <FabricListItemSimple items={[{ id: "profile", label: "Profile" }]} />
        <FabricTabs
          aria-label="Account"
          tabs={[
            { value: "plan", label: "Plan tab" },
            { value: "usage", label: "Usage tab" },
          ]}
          value="plan"
          onChange={() => {}}
        />
        <FabricAlert subVariant="completeSuccess" title="Payment received">
          Thanks for your order.
        </FabricAlert>
        <FabricCheckbox label="Send receipts" />
        <FabricStepper activeStep={0} steps={[{ label: "Details" }, { label: "Payment" }]} />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <FabricAvatar name="Ada Lovelace" />
          <FabricButton variant="contained">Upgrade</FabricButton>
        </div>
      </div>
    </ThemeProvider>
  );
}

const meta: Meta<typeof CustomFont> = {
  title: "Foundations/Custom Font",
  component: CustomFont,
  tags: ["test"],
};

export default meta;

const fontOf = (el: Element) => getComputedStyle(el).fontFamily;

/** Every piece of text uses the theme's font, including Fabric's own text styles. */
export const Georgia: StoryObj<typeof CustomFont> = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const text of ["Billing", "Manage plans and invoices.", "Plan", "Renews on May 1", "Seats", "$240", "Profile", "Payment received", "Thanks for your order.", "Send receipts", "Details"]) {
      await expect(fontOf(canvas.getByText(text)), text).toContain("Georgia");
    }
    await expect(fontOf(canvas.getByRole("button", { name: "Upgrade" }))).toContain("Georgia");
    await expect(fontOf(canvas.getByRole("tab", { name: "Plan tab" }))).toContain("Georgia");
    await expect(fontOf(canvas.getByText("AL"))).toContain("Georgia");
  },
};
