import React, { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { FabricButton } from "@fabric-kit/components";
import Apps from "@fabric-kit/icons/Apps";
import Link from "@fabric-kit/icons/Link";
import Notifications from "@fabric-kit/icons/Notifications";
import PlayArrow from "@fabric-kit/icons/PlayArrow";
import Publish from "@fabric-kit/icons/Publish";
import Settings from "@fabric-kit/icons/Settings";
import {
  FabricCanvasValidationWidget,
  FabricCanvasWorkspaceTopBar,
  type CanvasValidationGroup,
  type CanvasTopBarAction,
} from '../src';
import { Box } from "@mui/material";

const validationGroups: CanvasValidationGroup[] = [
  {
    id: 'webhook-warning',
    nodeId: 'node-webhook',
    nodeLabel: 'Webhook 1',
    nodeType: 'webhook',
    items: [
      {
        id: 'webhook-warning-1',
        code: 'NOT_CONFIGURED',
        title: 'Not Configured',
        severity: 'warning',
        message: 'No authentication configured',
        context: 'Consider adding authentication to secure your webhook endpoint',
      },
    ],
  },
  {
    id: 'notification-error',
    nodeId: 'node-notification',
    nodeLabel: 'Notification 1',
    nodeType: 'notification',
    items: [
      {
        id: 'notification-error-1',
        severity: 'error',
        code: 'REQUIRED_FIELD_MISSING',
        title: 'Required Field Missing',
        message: 'Recipient email is required.',
        context: 'Configure recipient details in node settings.',
      },
    ],
  },
];

const meta = {
  title: 'Kits/Canvas Builder/Workspace Components',
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const ValidationWidget: Story = {
  render: () => {
    const [activePopoverId, setActivePopoverId] = useState<string | null>(null);
    return (
      <Box sx={{ p: 2 }}>
        <FabricCanvasValidationWidget
          popoverId="global-validation"
          activePopoverId={activePopoverId}
          onActivePopoverChange={setActivePopoverId}
          groups={validationGroups}
          renderNodeIcon={(nodeType) =>
            nodeType === 'webhook' ? (
              <Link sx={{ color: 'text.secondary' }} />
            ) : nodeType === 'notification' ? (
              <Notifications sx={{ color: 'text.secondary' }} />
            ) : null
          }
        />
      </Box>
    );
  },
};

export const WorkspaceTopBar: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: () => <SampleTopBar />,
};

/** The items' boxes, for the overlap check: every button, chip and title in the bar. */
function itemBoxes(bar: HTMLElement) {
  return [...bar.querySelectorAll<HTMLElement>('button, .MuiChip-root, p, h1, h2, h3')]
    .filter((el) => !el.parentElement?.closest('button, .MuiChip-root'))
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.width > 0 && r.height > 0);
}

/**
 * The same bar in narrower containers. At each width no two items overlap and nothing spills
 * past the bar: the title shortens with an ellipsis and the actions wrap to another row. With
 * room for everything (1400px) it stays one row.
 */
export const WorkspaceTopBarNarrow: Story = {
  tags: ['test'],
  render: () => (
    <Box sx={{ display: 'grid', gap: 3 }}>
      {[360, 620, 900, 1400].map((width) => (
        <Box key={width} data-width={width} sx={{ width, border: '1px dashed', borderColor: 'divider' }}>
          <SampleTopBar />
        </Box>
      ))}
    </Box>
  ),
  play: async ({ canvasElement }) => {
    for (const frame of canvasElement.querySelectorAll<HTMLElement>('[data-width]')) {
      const bar = frame.firstElementChild as HTMLElement;
      const outer = bar.getBoundingClientRect();
      // With room for everything, the bar stays one 48px row.
      if (frame.dataset.width === '1400') await expect(outer.height).toBeLessThanOrEqual(48.5);
      const boxes = itemBoxes(bar);
      for (const { el, r } of boxes) {
        await expect(r.right, `${frame.dataset.width}px: "${el.textContent}" spills past the bar`).toBeLessThanOrEqual(outer.right + 0.5);
        await expect(r.left, `${frame.dataset.width}px: "${el.textContent}" spills past the bar`).toBeGreaterThanOrEqual(outer.left - 0.5);
      }
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i].r;
          const b = boxes[j].r;
          const overlap = a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
          await expect(overlap, `${frame.dataset.width}px: "${boxes[i].el.textContent}" overlaps "${boxes[j].el.textContent}"`).toBe(false);
        }
      }
    }
  },
};

function SampleTopBar() {
    const [activePopoverId, setActivePopoverId] = useState<string | null>(null);
    const actions = useMemo<CanvasTopBarAction[]>(
      () => [
        {
          id: 'validation',
          slot: 'validation',
          content: (
            <FabricCanvasValidationWidget
              popoverId="topbar-validation"
              activePopoverId={activePopoverId}
              onActivePopoverChange={setActivePopoverId}
              groups={validationGroups}
              renderNodeIcon={(nodeType) =>
                nodeType === 'webhook' ? (
                  <Link sx={{ color: 'text.secondary' }} />
                ) : nodeType === 'notification' ? (
                  <Notifications sx={{ color: 'text.secondary' }} />
                ) : null
              }
            />
          ),
        },
        {
          id: 'run-now',
          slot: 'runNow',
          label: 'Run now',
          icon: <PlayArrow sx={{ width: 16, height: 16 }} />,
        },
        {
          id: 'mode-toggle',
          slot: 'modeToggle',
          label: 'View',
        },
        {
          id: 'settings',
          slot: 'settings',
          label: 'Settings',
          icon: <Settings sx={{ width: 16, height: 16 }} />,
        },
        {
          id: 'publish',
          slot: 'publish',
          label: 'Publish',
          icon: <Publish sx={{ width: 16, height: 16 }} />,
        },
        {
          id: 'version-history',
          slot: 'versionHistory',
          label: 'Version history',
        },
      ],
      [activePopoverId],
    );

    return (
      <FabricCanvasWorkspaceTopBar
        title="Sample workflow"
        mode="edit"
        onBack={() => undefined}
        titleIcon={<Apps sx={{ width: 24, height: 24 }} />}
        actions={actions}
        statusSlot={
          <FabricButton
            size="small"
            variant="text"
            sx={{
              color: 'text.secondary',
              textTransform: 'none',
              fontSize: '10px',
              fontWeight: 500,
              lineHeight: 1.6,
            }}
          >
            Autosaved
          </FabricButton>
        }
        modeLabels={{ edit: 'Edit mode', view: 'Read only' }}
      />
    );
}
